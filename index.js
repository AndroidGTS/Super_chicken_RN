/**
 * @format
 */

import { AppRegistry, Text, TextInput } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import {OneSignal, LogLevel} from 'react-native-onesignal';
import { getNotification, saveNavUser, saveNotification, saveNotificationData, saveOrdertype } from './workers/localStorage';

Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;
TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;

 OneSignal.Debug.setLogLevel(LogLevel.Verbose);
  // Initialize with your OneSignal App ID
  OneSignal.initialize('611c7e65-eaab-470b-b532-79bed22e954f');
OneSignal.Notifications.requestPermission(false);

const buildNotifObj = (notification, data) => {
  return {
    title: notification?.title,
    body: notification?.body,
    picture: notification?.bigPicture,
    launchURL: notification?.launchURL,
    order_status: data?.order_status,
    type: data?.type,
    url:data?.url,
    order_id: data?.order_id,
    order_type: data?.order_type,
    category_id: data?.category_id,
    delivery_boy_id: data?.delivery_boy_id,
    status: false,
    // date: format(new Date(), 'dd-MM-yyyy'),
    // time: format(new Date(), 'hh:mm - a'),
  };
};
  OneSignal.Notifications.addEventListener('foregroundWillDisplay', (event) => {
      // console.log('🔥 Foreground Event Triggered');

  const notification = event.notification;
  const data = notification?.additionalData;
// console.log('Foreground Notification Data:', notification);
  const obj = buildNotifObj(notification, data);
  localNotifySave(obj);
  event.notification.display(); // show the notification
});

// ─── Notification Click/Opened Handler ───────────────────────
OneSignal.Notifications.addEventListener('click', (event) => {
  // console.log("eventevent", event);
  const notification = event.notification;
  const data = notification?.additionalData;
// console.log('Notification Clicked Data:', data);
  const obj = buildNotifObj(notification, data);
  localNotifySave(obj);
  oprnHandlerNav(obj);
});

// ─── Build Notification Object ────────────────────────────────

// console.log("buildNotifObjbuildNotifObjbuildNotifObj",buildNotifObj)
const oprnHandlerNav = async (items) => {
  // console.log('NaviIdNaviIdNaviIdNaviIdNaviIdNaviId',items)
  await saveNavUser(items.order_id);
  await saveOrdertype(items.type);
  await saveNotificationData(items)
};

// ─── Save Notification to Local Storage ──────────────────────
const localNotifySave = async (props) => {
  try {
    let getRecentNotify = (await getNotification()) || [];

    if (getRecentNotify.length > 0) {
      const isDuplicate = getRecentNotify.some(
        (item) => item.time === props.time,
      );
      if (isDuplicate) return;
    }

    getRecentNotify.push(props);
    await saveNotification(getRecentNotify);
  } catch (error) {
    console.error('localNotifySave error:', error);
  }
};
AppRegistry.registerComponent(appName, () => App);
