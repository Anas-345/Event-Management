const ROLE_CONFIG = {
    organizer: {
        badge: "Organizer View",
        title: "My Events",
        subtitle: "Manage the events you host, track attendance capacity, and update event status.",
        emptyTitle: "You haven't created any events yet",
        emptyDescription:
            "Start planning your first gathering — set a schedule, venue, and capacity in under a minute.",
        showCreateButton: true,
    },
    attendee: {
        badge: "Attendee View",
        title: "Discover Events",
        subtitle: "Explore upcoming events near you, check seat availability, and save your spot.",
        emptyTitle: "No events available right now",
        emptyDescription:
            "New events from organizers will appear here as soon as they are published. Check back soon!",
        showCreateButton: false,
    },
    admin: {
        badge: "Admin View",
        title: "All Platform Events",
        subtitle: "Oversee every event across the platform, review organizers, and moderate schedules.",
        emptyTitle: "No events on the platform",
        emptyDescription:
            "Once organizers begin publishing events, all scheduled, completed, and cancelled listings will appear here.",
        showCreateButton: false,
    },
}

export { ROLE_CONFIG }