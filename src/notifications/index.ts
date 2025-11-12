import { Platform } from 'react-native';
import PushNotification from 'react-native-push-notification';

// Configure push notifications (local)
export function configureNotifications() {
  PushNotification.configure({
    onRegister: function (_token: any) {
      // console.log('TOKEN:', token);
    },
    onNotification: function (notification: any) {
      // console.log('NOTIFICATION:', notification);
      // required on iOS only
      if (notification.finish) {
        // @ts-ignore
        notification.finish(PushNotification.FetchResult?.NoData);
      }
    },
    popInitialNotification: true,
    requestPermissions: Platform.OS === 'ios',
  });

  // Create default channel for Android
  PushNotification.createChannel(
    {
      channelId: 'tasks-channel',
      channelName: 'Task reminders',
      importance: 4,
    },
    (_created: boolean) => {
      // channel created callback
    }
  );
}

export function scheduleNotification(task: any, minutesFromNow: number) {
  if (!minutesFromNow || minutesFromNow <= 0) return;
  const date = new Date(Date.now() + minutesFromNow * 60 * 1000);
  PushNotification.localNotificationSchedule({
    channelId: 'tasks-channel',
    title: 'Recordatorio: ' + (task.title || 'Tarea'),
    message: task.description || 'Revisa tu tarea',
    date,
    allowWhileIdle: true,
    userInfo: { taskId: task.id },
  });
}

export default { configureNotifications, scheduleNotification };
