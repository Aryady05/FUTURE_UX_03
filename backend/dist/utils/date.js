function startOfDay(date) {
    const copy = new Date(date);
    copy.setHours(0, 0, 0, 0);
    return copy;
}
export function formatTaskCategory(dueAt) {
    const dueDay = startOfDay(dueAt).getTime();
    const today = startOfDay(new Date()).getTime();
    if (dueDay < today) {
        return "Overdue";
    }
    if (dueDay === today) {
        return "Due Today";
    }
    return "Upcoming";
}
export function formatDueLabel(dueAt) {
    const now = new Date();
    const today = startOfDay(now);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dueDay = startOfDay(dueAt).getTime();
    const time = dueAt.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
    });
    if (dueDay === today.getTime()) {
        return `Today, ${time}`;
    }
    if (dueDay === yesterday.getTime()) {
        return "Missed yesterday";
    }
    if (dueDay === tomorrow.getTime()) {
        return `Tomorrow, ${time}`;
    }
    return dueAt.toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}
export function formatActivityTimestamp(date) {
    const diffMs = Date.now() - date.getTime();
    const diffMinutes = Math.floor(diffMs / 60_000);
    if (diffMinutes < 60) {
        return `${Math.max(diffMinutes, 1)} minutes ago`;
    }
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) {
        return `${diffHours} hours ago`;
    }
    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}
