package com.atmosphere.weather

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.concurrent.Executors

open class BaseAtmosWidgetProvider(private val layoutResId: Int) : AppWidgetProvider() {

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (appWidgetId in appWidgetIds) {
            AtmosWidgetUpdater.update(context, appWidgetManager, appWidgetId, layoutResId)
        }
    }

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)
        if (intent.action == AtmosWidgetUpdater.ACTION_REFRESH) {
            val mgr = AppWidgetManager.getInstance(context)
            val ids = mgr.getAppWidgetIds(ComponentName(context, this::class.java))
            onUpdate(context, mgr, ids)
        }
    }
}

class AtmosPillWidgetProvider : BaseAtmosWidgetProvider(R.layout.atmos_widget_pill)
class AtmosWidgetProvider : BaseAtmosWidgetProvider(R.layout.atmos_widget)
class AtmosStripWidgetProvider : BaseAtmosWidgetProvider(R.layout.atmos_widget_strip)
class AtmosCardWidgetProvider : BaseAtmosWidgetProvider(R.layout.atmos_widget_card)

object AtmosWidgetUpdater {
    const val ACTION_REFRESH = "com.atmosphere.weather.ACTION_REFRESH_WIDGET"
    private val executor = Executors.newSingleThreadExecutor()

    fun refreshAll(context: Context) {
        val providers = arrayOf(
            AtmosPillWidgetProvider::class.java,
            AtmosWidgetProvider::class.java,
            AtmosStripWidgetProvider::class.java,
            AtmosCardWidgetProvider::class.java
        )
        for (cls in providers) {
            val intent = Intent(context, cls).apply { action = ACTION_REFRESH }
            context.sendBroadcast(intent)
        }
    }

    fun update(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetId: Int,
        layoutResId: Int
    ) {
        val views = RemoteViews(context.packageName, layoutResId)

        val launchIntent = Intent(context, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val pendingLaunch = PendingIntent.getActivity(
            context,
            layoutResId,
            launchIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        views.setOnClickPendingIntent(R.id.widget_root, pendingLaunch)

        appWidgetManager.updateAppWidget(appWidgetId, views)

        executor.execute {
            try {
                val prefs = context.getSharedPreferences("atmos_widget", Context.MODE_PRIVATE)
                val lat = prefs.getString("lat", "13.0827") ?: "13.0827"
                val lon = prefs.getString("lon", "80.2707") ?: "80.2707"
                val city = prefs.getString("city", "Chennai") ?: "Chennai"

                val apiUrl =
                    "https://api.open-meteo.com/v1/forecast?latitude=$lat&longitude=$lon" +
                        "&current=temperature_2m,apparent_temperature,weather_code,is_day,relative_humidity_2m,wind_speed_10m" +
                        "&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=2"

                val conn = (URL(apiUrl).openConnection() as HttpURLConnection).apply {
                    connectTimeout = 8000
                    readTimeout = 8000
                }
                val body = conn.inputStream.bufferedReader().use { it.readText() }
                conn.disconnect()

                val json = JSONObject(body)
                val cur = json.getJSONObject("current")
                val daily = json.getJSONObject("daily")
                val hourly = json.getJSONObject("hourly")

                val temp = Math.round(cur.getDouble("temperature_2m"))
                val feels = Math.round(cur.getDouble("apparent_temperature"))
                val code = cur.getInt("weather_code")
                val isDay = cur.optInt("is_day", 1) == 1
                val humidity = cur.getInt("relative_humidity_2m")
                val wind = Math.round(cur.getDouble("wind_speed_10m"))
                val hi = Math.round(daily.getJSONArray("temperature_2m_max").getDouble(0))
                val lo = Math.round(daily.getJSONArray("temperature_2m_min").getDouble(0))

                views.setTextViewText(R.id.widget_city, city)
                views.setTextViewText(R.id.widget_temp, "${temp}°")
                views.setTextViewText(R.id.widget_condition, mapWmoLabel(code, isDay))
                val (f1, f2, f3) = pickCharacterFrames(code, isDay)
                views.setImageViewResource(R.id.widget_char_f1, f1)
                views.setImageViewResource(R.id.widget_char_f2, f2)
                views.setImageViewResource(R.id.widget_char_f3, f3)

                val updatedTime = SimpleDateFormat("h:mm a", Locale.getDefault()).format(Date())
                if (layoutResId == R.layout.atmos_widget || layoutResId == R.layout.atmos_widget_card) {
                    views.setTextViewText(R.id.widget_meta, "High ${hi}°   Low ${lo}°   ${humidity}%   ·   ${updatedTime}")
                }
                if (layoutResId == R.layout.atmos_widget_card) {
                    views.setTextViewText(
                        R.id.widget_details,
                        "Humidity ${humidity}%   Wind ${wind} km/h   Feels ${feels}°\nUpdated ${updatedTime}   ·   Auto 30m"
                    )
                }
                if (layoutResId == R.layout.atmos_widget_strip || layoutResId == R.layout.atmos_widget_card) {
                    val times = hourly.getJSONArray("time")
                    val temps = hourly.getJSONArray("temperature_2m")
                    val currentPrefix = cur.optString("time", "").take(13) // YYYY-MM-DDTHH
                    var startIdx = 0
                    if (currentPrefix.isNotEmpty()) {
                        for (idx in 0 until times.length()) {
                            if (times.getString(idx).startsWith(currentPrefix)) {
                                startIdx = idx
                                break
                            }
                        }
                    }
                    val hrIds = intArrayOf(
                        R.id.widget_hr_0,
                        R.id.widget_hr_1,
                        R.id.widget_hr_2,
                        R.id.widget_hr_3
                    )
                    for (i in hrIds.indices) {
                        val idx = startIdx + i
                        if (idx < temps.length()) {
                            val label = if (i == 0) "Now" else formatHourLabel(times.getString(idx))
                            val t = Math.round(temps.getDouble(idx))
                            views.setTextViewText(hrIds[i], "$label\n${t}°")
                        }
                    }
                }

                appWidgetManager.updateAppWidget(appWidgetId, views)
            } catch (_: Exception) {
                // Keep cached widget UI if offline
            }
        }
    }

    private fun formatHourLabel(iso: String): String {
        val part = iso.substringAfter("T", "")
        val hr = part.substringBefore(":").toIntOrNull() ?: return iso
        val h12 = if (hr % 12 == 0) 12 else hr % 12
        return "$h12${if (hr >= 12) "p" else "a"}"
    }

    private fun mapWmoLabel(code: Int, isDay: Boolean): String = when (code) {
        0 -> if (isDay) "Clear Sky" else "Clear Night"
        1, 2 -> if (isDay) "Partly Cloudy" else "Cloudy Night"
        3 -> "Overcast"
        45, 48 -> "Foggy"
        51, 53, 55, 61, 63, 65, 80, 81, 82 -> "Rainy"
        71, 73, 75, 77, 85, 86 -> "Snowy"
        95, 96, 99 -> "Stormy"
        else -> "Fair"
    }

    private fun pickCharacterFrames(code: Int, isDay: Boolean): Triple<Int, Int, Int> = when (code) {
        95, 96, 99 -> Triple(R.drawable.char_stormy, R.drawable.char_stormy_f2, R.drawable.char_stormy_f3)
        71, 73, 75, 77, 85, 86 -> Triple(R.drawable.char_snowy, R.drawable.char_snowy_f2, R.drawable.char_snowy_f3)
        51, 53, 55, 61, 63, 65, 80, 81, 82 -> Triple(R.drawable.char_rainy, R.drawable.char_rainy_f2, R.drawable.char_rainy_f3)
        3, 45, 48 -> Triple(R.drawable.char_cloudy, R.drawable.char_cloudy_f2, R.drawable.char_cloudy_f3)
        0, 1, 2 -> if (isDay) {
            Triple(R.drawable.char_sunny, R.drawable.char_sunny_f2, R.drawable.char_sunny_f3)
        } else {
            Triple(R.drawable.char_night, R.drawable.char_night_f2, R.drawable.char_night_f3)
        }
        else -> if (isDay) {
            Triple(R.drawable.char_sunny, R.drawable.char_sunny_f2, R.drawable.char_sunny_f3)
        } else {
            Triple(R.drawable.char_night, R.drawable.char_night_f2, R.drawable.char_night_f3)
        }
    }
}
