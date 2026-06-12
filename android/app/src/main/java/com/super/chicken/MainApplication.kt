package com.super.chicken

import android.app.Application
import android.app.NotificationChannel
import android.app.NotificationManager
import android.os.Build
import android.net.Uri
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList = PackageList(this).packages
    )
  }

  override fun onCreate() {
    super.onCreate()

    // 🔥 CREATE CUSTOM NOTIFICATION CHANNEL
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
      val channelId = "custom_sound"
      val channelName = "Custom Sound"

      val soundUri = Uri.parse("android.resource://$packageName/raw/notification")

      val channel = NotificationChannel(
        channelId,
        channelName,
        NotificationManager.IMPORTANCE_HIGH
      )

      channel.setSound(soundUri, null)

      val manager = getSystemService(NotificationManager::class.java)
      manager.createNotificationChannel(channel)
    }

    loadReactNative(this)
  }
}