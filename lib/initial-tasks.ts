import type { Task } from "./todo-types";

export const INITIAL_TASKS: Task[] = [
  { id: 1, title: "Design new UI presentation", project: "Dribbble marketing", status: "todo", progress: 7, max: 10, date: "2024-08-24", tags: 7, att: 2 },
  { id: 2, title: "Add more UI/UX mockups", project: "Pinterest promotion", status: "todo", progress: 4, max: 10, date: "2024-08-25", tags: 0, att: 0 },
  { id: 3, title: "Design few mobile screens", project: "Dropbox mobile app", status: "todo", progress: 3, max: 10, date: "2024-08-26", tags: 6, att: 4 },
  { id: 4, title: "Create a tweet and promote", project: "Twitter marketing", status: "todo", progress: 2, max: 14, date: "2024-08-27", tags: 0, att: 0 },
  { id: 5, title: "Design system update", project: "Oreo website project", status: "inprogress", progress: 3, max: 10, date: "2024-11-12", tags: 0, att: 0 },
  { id: 6, title: "Create brand guideline", project: "Oreo branding project", status: "inprogress", progress: 7, max: 10, date: "2024-11-13", tags: 2, att: 13 },
  { id: 7, title: "Create wireframe for iOS app", project: "Oreo iOS app project", status: "inprogress", progress: 4, max: 10, date: "2024-11-14", tags: 0, att: 0 },
  { id: 8, title: "Create UI kit for layout", project: "Crypto mobile app", status: "inprogress", progress: 3, max: 10, date: "2024-11-15", tags: 23, att: 12 },
  { id: 9, title: "Add product to the market", project: "UiB marketplace", status: "done", progress: 10, max: 10, date: "2024-01-06", tags: 1, att: 5 },
  { id: 10, title: "Launch product promotion", project: "Kickstarter campaign", status: "done", progress: 10, max: 10, date: "2024-01-07", tags: 17, att: 3 },
  { id: 11, title: "Make twitter banner", project: "Twitter marketing", status: "done", progress: 10, max: 10, date: "2024-01-08", tags: 0, att: 0 },
];

export const NEXT_ID_START = 12;
