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
import java.util.concurrent.Executors

class AtmosWidgetProvider : AppWidgetProvider() {

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (appWidgetId in appWidgetIds) {
            updateWidget(context, appWidgetManager, appWidgetId)
        }
    }

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)
        if (intent.action == ACTION_REFRESH) {
            val mgr = AppWidgetManager.getInstance(context)
            val ids = mgr.getAppWidgetIds(ComponentName(context, AtmosWidgetProvider::class.java))
            onUpdate(context, mgr, ids)
        }
    }

    companion object {
        const val ACTION_REFRESH = "com.atmosphere.weather.ACTION_REFRESH_WIDGET"
        private val executor = Executors.newSingleThreadExecutor()

        fun updateWidget(
            context: Context,
            appWidgetManager: AppWidgetManager,
            appWidgetId: Int
        ) {
            val views = RemoteViews(context.packageName, R.layout.atmos_widget)

            // Tap anywhere on widget to open the full Atmos app
            val launchIntent = Intent(context, MainActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
            }
            val pendingLaunch = PendingIntent.getActivity(
                context,
                0,
                launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            views.setOnClickPendingIntent(R.id.widget_root, pendingLaunch)

            // Tap refresh icon to force update
            val refreshIntent = Intent(context, AtmosWidgetProvider::class.java).apply {
                action = ACTION_REFRESH
            }
            val pendingRefresh = PendingIntent.getBroadcast(
                context,
                1,
                refreshIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            views.setOnClickPendingIntent(R.id.widget_refresh, pendingRefresh)

            appWidgetManager.updateAppWidget(appWidgetId, views)

            // Fetch live weather from Open-Meteo in background
            executor.execute {
                try {
                    val prefs = context.getSharedPreferences("atmos_widget", Context.MODE_PRIVATE)
                    val lat = prefs.getString("lat", "13.0827") ?: "13.0827"
                    val lon = prefs.getString("lon", "80.2707") ?: "80.2707"
                    val city = prefs.getString("city", "Chennai") ?: "Chennai"

                    val apiUrl =
                        "https://api.open-meteo.com/v1/forecast?latitude=$lat&longitude=$lon" +
                            "&current=temperature_2m,weather_code,relative_humidity_2m" +
                            "&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1"

                    val conn = (URL(apiUrl).openConnection() as HttpURLConnection).apply {
                        connectTimeout = 8000
                        readTimeout = 8000
                    }
                    val body = conn.inputStream.bufferedReader().use { it.readText() }
                    conn.disconnect()

                    val json = JSONObject(body)
                    val cur = json.getJSONObject("current")
                    val daily = json.getJSONObject("daily")

                    val temp = Math.round(cur.getDouble("temperature_2m"))
                    val code = cur.getInt("weather_code")
                    val humidity = cur.getInt("relative_humidity_2m")
                    val hi = Math.round(daily.getJSONArray("temperature_2m_max").getDouble(0))
                    val lo = Math.round(daily.getJSONArray("temperature_2m_min").getDouble(0))

                    views.setTextViewText(R.id.widget_city, city)
                    views.setTextViewText(R.id.widget_temp, "${temp}°")
                    views.setTextViewText(R.id.widget_condition, mapWmoLabel(code))
                    views.setTextViewText(R.id.widget_meta, "H:${hi}° L:${lo}° • ${humidity}%")

                    appWidgetManager.updateAppWidget(appWidgetId, views)
                } catch (_: Exception) {
                    // Keep existing cached widget text if offline
                }
            }
        }

        private fun mapWmoLabel(code: Int): String = when (code) {
            0 -> "☀ Clear Sky"
            1, 2 -> "⛅ Partly Cloudy"
            3 -> "☁ Overcast"
            45, 48 -> "🌫 Foggy"
            51, 53, 55, 61, 63, 65, 80, 81, 82 -> "🌧 Rainy"
            71, 73, 75, 77, 85, 86 -> "❄ Snowy"
            95, 96, 99 -> "⛈ Stormy"
            else -> "🌤 Fair"
        }
    }
}
