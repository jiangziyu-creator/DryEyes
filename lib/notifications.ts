export async function requestNotificationPermissions() {
  console.warn("Notifications are disabled in Expo Go. Use a development build for production reminders.");
  return false;
}

export async function scheduleTreatmentReminder(
  treatmentId: string,
  title: string,
  hour: number,
  minute: number
) {
  console.warn(
    `Reminder skipped in Expo Go for ${title} at ${hour}:${String(minute).padStart(2, "0")}.`
  );

  return false;
}

export async function cancelAllReminders() {
  console.warn("No reminders to cancel in Expo Go.");
}

export async function getNotificationStatusText() {
  return "Notifications are disabled while testing in Expo Go. Full reminders will work in a development build.";
}