# 14 — Spec: Feedback Components

> Source: `https://arco.design/docs/en-US/spec/...` (Alert, Drawer, Message, Modal, Notification, Popconfirm, Progress, Skeleton)

---

## Alert

Display warning information to the user. The Alert is used to display the information that needs attention.

### Definition
Display information that needs attention; suitable for brief warning prompts.

### Anatomy

1. **Icon (optional)** — you can add an icon in front of the warning text to show the current information status.
2. **Prompt text (required)** — the content of the prompt is recommended not to exceed 1 line.
3. **Auxiliary text (optional)** — when the content is relatively long, supplementary prompts can be provided through auxiliary text.
4. **Link (optional)** — you can add a link after the warning text.
5. **Cross (optional)** — click to close the warning prompt.

### Component Type
There are **four styles**: **normal, success, warning, and error**, configurable per scenario.

### When to use
- When a page needs to display warning information to the user.
- The non-floating static display form is always displayed and will not disappear automatically. The user can click to close.

### When not to use
1. When a normal input item reports an error, use the **error report style of the input item** itself, or use **global prompt** instead of **warning prompt**.
2. It is recommended to use **Card** or **Bubble Card** instead of **Warning Tips** when it is used to present general reminder information.

### Layout
It can be placed in a variety of containers such as "pages, dialog boxes, drawers", etc., and is **generally displayed on the top of the container**.

### Related
- Message
- Popover

---

## Drawer

A floating layer that slides in from the edge of the screen.

### Definition
The drawer is a drawer-like panel that slides out from one side of the screen, which covers part of the screen content when called out.

### Anatomy

1. **Title (Required)** — plain text title.
2. **Body (Required)** — can contain text descriptions, forms, tables, step bars, and notifications.
3. **Action button (optional)** — generally there are two buttons (usually "OK, Cancel").
4. **Cross (optional)** — click to close the pop-up window.
5. **Black mask (optional)** — the black mask covers the entire page, and the content of the page below the mask does not respond to scrolling and clicking.

### Component Type

| Type | Description |
|---|---|
| **Basic drawer** | Supports information display or entry, usually with a black overlay. |
| **Help Tips Drawer** | E.g. help center, information details view. If you need to view it in conjunction with the page content at this time, it **does not have a black mask**. |

### Component Size
- The **height of the drawer is one screen**, and the **width cannot exceed one screen**.

### Component Status
1. **Click on the black mask** — the drawer for displaying general information can be closed by clicking the black mask, but if it is the drawer for information entry, it is **not recommended** to click the black mask to close the dialog, which may cause the data to be filled in. The loss.
2. **Display of overflow content** — if the text content exceeds the maximum height of the drawer, the content part can respond to **vertical scrolling**, and the title and action buttons remain fixed when scrolling. The contents of the drawer **cannot support horizontal scrolling**.
3. **Secondary Jump in Drawer** — drawer stacking method can be used, or enter the second page in the current drawer, after entering the second page, a "breadcrumb / return button" is required to support returning to the first level page.

### When to use
1. **Display auxiliary information** — display auxiliary information based on page content.
2. **Information quick input** — enter the quick input of information without interrupting the current process.

### When not to use
When there is too little content in the drawer and no high-frequency operation is required, it is recommended to use **Dialog** instead of **Drawer**.

### Layout
1. The **position** of the drawer supports four positions "up, down, left, and right". It is recommended to use a **unified position** within the same business.
2. **Title** in the drawer is aligned to the **left**.
3. The **action buttons** in the drawer are aligned to the **right**.

### Copywriting Guide
1. **Title** should be short and use a combination of verbs and nouns to clearly describe the task or purpose.
2. The **text** should only contain content related to the completion of the current task. If you need to include reference documents such as "PDF", please include it as a link in the modal body.
3. **Action button** use descriptive words for operations such as adding, deleting, and saving, and avoid using fuzzy words.

### Related
- Modal

---

## Message

Lightweight global feedback triggered by user actions.

### Definition
Lightweight global feedback triggered by user actions.

### Anatomy

| Component | Description |
|---|---|
| 1. Text (required) | Provide feedback information such as success, warning and error, and allow text links to be added. |
| 2. Icon (optional) | Success, warning and error icons can be provided, can be used with text. |
| 3. Button (optional) | According to business needs, choose whether there is a close button. |

### Component Type — 5 levels

| Type | Description |
|---|---|
| **Guide reminder** (Info) | Used to convey loading, help, and guide information. |
| **Normal reminder** (Normal) | Used to convey auxiliary information. |
| **Success reminder** (Success) | Used to convey successful and positive information. |
| **Warning prompt** (Warning) | Used to convey reminder and warning information. |
| **Failure prompt** (Error) | Used to convey serious information such as errors and failures. |

### Component Status
Divided into **default state** and **loading**.

### When to use
- Used to provide feedback information such as success, warning, and error.
- Lightweight prompt mode that does not interrupt user operations.

### Layout
The global prompt has **two different pop-up positions, namely the top and the bottom**.

### Copywriting Guide
- The copy should **clearly describe the current situation, explain the reasons, and give clear operating instructions**.
- The description copy should adopt a **structured expression format** that is easy for users to read, and avoid long discussions.
- Allow text links in the description.

### Related
- Notification

---

## Modal

Open a floating layer on the current page to carry related operations.

### Definition
The dialog box is used for **key information entry or information confirmation**. When the dialog box is called out, the user's current task process will be interrupted, so please use the dialog box carefully to avoid excessive interference to the user.

Dialog boxes are usually used for tasks that are **quick and do not require frequent operations**, such as "rename".

### Anatomy

1. **Title (required)** — can be plain text, or can have an icon before the text to indicate the status.
2. **Body (optional)** — can contain text descriptions, forms, tables, step bars, and notifications.
3. **Action button (optional)** — notification pop-ups generally contain only two buttons, and confirmation or information entry pop-ups generally contain two buttons (usually "OK, Cancel").
4. **Close button (optional)** — click to close the pop-up window.
5. **Black mask (required)** — the black mask covers the entire page, and the content of the page below the mask does not respond to scrolling and clicking.

### Component Type — 3

| Type | Description |
|---|---|
| **Function dialog** | Support information display or input. |
| **Confirmation dialog** | Often used for **secondary confirmation of delete operations** to prevent irreversible data loss. |
| **Message prompt dialog** | Used for status prompts, including four states of "general information, success, warning, and error". |

Function dialog box supports information display or input; can be added with **warning tips, tabs, step bars, data shuttle boxes** etc.

### Component Size
- There are **3 dialog sizes**: **small size (fixed width 400px), medium size (520px), and large size (720px)**.
- The dialog box has a **limited width** and adapts to the height according to the content. The **maximum height cannot exceed one screen**.

### Component Status
1. **Click on the black mask** — the dialog box for general information display can be closed by clicking on the black mask. (For data-entry dialogs, **do not close on mask click** to prevent data loss.)
2. **Display of overflow content** — if the text content exceeds the maximum height of the dialog box, the content part can respond to **vertical scrolling**, and the title and action buttons remain fixed when scrolling. The content of the dialog box **cannot support horizontal scrolling**.

### When to use
1. **Require immediate response from the user** — use a dialog box to request to prevent the user from continuing.
2. **Notify user of emergency information** — use a dialog box to notify users of emergency information about their current tasks, usually used to report system errors or inform results.
3. **Confirm user's decision** — use the dialog box to confirm the user's decision and clearly describe the potential consequences that the current behavior may cause. If the behavior is destructive or irreversible, use an **error warning color**.

### When not to use
1. When there is too much content in the dialog box, complicated operations are needed, or even a second jump is required, it is recommended to use **Drawer** or **New Page** instead of **Dialog**.
2. When used for **frequent confirmation operations**, it is recommended to use **bubble confirmation box (Popconfirm)** instead of **dialog box**, because the mouse operation line of the bubble confirmation box is shorter, which is convenient for users to perform multiple operations.
3. When closing the dialog box requires a second confirmation, it is recommended to use **bubble confirmation box** instead of **superimposed dialog** for "second confirmation".

### Layout
1. **Position** of the dialog box supports **center or top display**. It is recommended to use a unified position within the same business.
2. **Title** in the dialog box supports **left or center alignment**. It is recommended to use a uniform alignment in the same business.
3. The **action button** in the dialog box supports **right or center alignment**. It is recommended to use a uniform alignment in the same business.
4. When the dialog box "Loading" and "Loading complete", the **height** should be the same to avoid the size and position jump.

### Copywriting Guide
1. **Title** should be short and use a combination of verbs and nouns to clearly describe the task or purpose.
2. The **text** should only contain content related to the completion of the current task. If you need to include reference documents such as "PDF", please include it as a link in the modal body.
3. **Action button** use descriptive words for operations such as adding, deleting, and saving, and avoid using fuzzy words.

### Related
- Drawer
- Popconfirm

---

## Notification

Display a notification message globally.

### Definition
Used to feed back important warning prompts and notification messages to users.

### Anatomy

1. **Title (required)** — deliver core information, and provide users with a quick overview or direct results of the notification.
2. **Notice text (optional)** — used to describe additional details or actionable steps. The body of the notification can include links; these links can be directed to the next steps.
3. **Action button (optional)** — allow users to process notifications or navigate them to a page with more detailed information.
4. **Close button (optional)** — close the notification reminder box.
5. **Icon (optional)** — assist in explaining notification types, allowing users to understand information more quickly and intuitively.
6. **Container (required)** — used to carry the notification reminder box.

### Component Type — 3

1. **General Information** — basic text.
2. **With icon** — commonly used to display system messages of "success, error, message, warning"; the icon can also be customized.
3. **With action button** — the action button allows users to process notifications or navigate them to a page with more detailed information.

### When to use
Generally used for **system-level notifications**, scenarios that need to attract user attention but **do not force users to process**. When a message appears, the user can choose to continue the current operation, or choose to process the current message.

1. **For notification only, no user processing required** — the user can choose to close it, or the system can close it automatically after a delay.
2. **Requires user processing** — the user needs to click the action button to select and confirm before proceeding. If it is important for the user to read or interact with the notification, it should **not include a close button**.

### When not to use
1. **Important information requires the user's attention and action** — use the **dialog box (Modal)** component.
2. **Some frequent and unimportant brief reminders** — use the **warning reminder (Alert)** component.

### Component Layout
The notification reminder box generally pops up a message prompt at the edge of the page, and it can pop up from the **upper left corner, upper right corner, lower left corner, and lower right corner**. Be consistent in the same system.

### Copywriting Guide
The notification reminder box provides limited space for content, so the content must be short and clear. Users should be able to quickly browse through notifications, understand the situation, and know what to do next.

1. **Title** — the title should be short and descriptive, explaining the most important information. If possible, use only the headline to convey the main message. Use periods only when the title is a complete sentence.
2. **Body Content** — be concise, avoid repeating or rewriting the title. Limit the content to one or two short sentences. Explain how to solve the problem through troubleshooting or next steps, and you can include a link to redirect the user to the next step.
3. **Behavior Label** — keep labels concise and clearly indicate actions that users can take. Limit behavior labels to one or two words.

### Interactive behavior
1. **Close** — the notification reminder can be turned off manually, or automatically at a set time. The delayed turn-off is generally **automatically turned off after 3 seconds** when it pops up.
2. **Operate notifications** — the user can click the action button to resolve the notification, such as "reply", "confirm" or enter the jump link.

### Related
- Alert
- Message
- Modal

---

## Popconfirm

A simple confirmation box of an action.

### Definition
Click the trigger and a bubble confirmation box will pop up.

### Anatomy

| Composition | Description |
|---|---|
| **Trigger** | Clicking on the trigger will evoke a bubble confirmation box; the trigger is usually a button or link. |
| **Floating layer** | The floating layer is a confirmation box container, which contains prompt text and operations that require user confirmation. |

### Component Type

- **Different pop-up positions** — in order to display the floating layer as close to the middle of the screen as possible, the display position of the floating layer can be selected according to the position of the trigger on the screen. There are **12 directions**.
- **Custom icon** — the icon in front of the confirmation box can be selected according to the context of the prompt text in the confirmation box. When the confirmation operation is at risk, the icon with a **warning** can be selected to attract the user's attention.

### Component Size
The bubble confirmation box is a lightweight feedback method with relatively little content. In use, the width of the floating layer will expand with the content response. To prevent the floating layer from being too wide and out of proportion, the content should be set to wrap width. **It is recommended to control the width of the floating layer within 320px.**

### When to use
The bubble confirmation box is mainly used for the **second confirmation operation**. For the second confirmation of the more conventional dialog box, the bubble confirmation box is lighter in form, less interference, and the control opening and closing methods are more convenient.

### When not to use
When there is a risk in the operation, a **dialog box (Modal)** should be used to draw the user's attention and give the user appropriate resistance to the operation.

### Related
- Modal
- Popover

---

## Progress

Give users feedback on the current running tasks, which is mostly used in scenes that run for a period of time, effectively reducing the anxiety of users in waiting.

### Definition
Give users feedback on the running status of tasks in the current system execution; mostly used in scenes that run for a period of time, effectively reducing the anxiety of users during waiting.

### Anatomy

1. **Current progress (required)** — real-time display of completed progress; the color contrasts strongly with the color of the total progress to show the current progress.
2. **Total progress (required)** — indicates the total progress that needs to be completed. It is recommended that the color does not have a color tendency.
3. **Progress description (recommended)** — a brief description of the current progress; can be a percentage, an icon or other custom fields.

### Component Type

| Type | Description |
|---|---|
| **Standard progress bar** | Common forms; divided into basic progress bar, progress bar with readings, progress bar with icons, etc. |
| **Annular progress bar** | Divided into basic progress ring, progress ring with readings, progress ring with icons, etc. Compared with the standard progress bar, it occupies more space, but has a stronger visual effect. When you need to display multiple indicators of a project and there is enough space, use the circular progress bar. |
| **Mini progress bar** | Mini progress bar occupies less space, but is weaker for the current progress status, and is mostly used for the progress display of less important projects. |

### Component Size
The size is divided into **three regular sizes: "small", "medium", and "large"**; can be distinguished from parameters such as size and thickness.

### Component Status — 4 states
**Progress state, complete state, loading state, and error state.**

### When to use
1. **When displaying project progress directly** — when the user needs to visually display the progress percentage of an operation or project (such as: download / install / upload operations or the current project occupancy status), use the progress bar.
2. **When the operation waiting time is long** — when an operation has a long waiting time (**more than 2s**), use the progress bar to effectively reduce the user's anxiety during the waiting process.
3. **When comparing progress** — when you need to compare multiple progresses at the same time, use the progress bar.

### When not to use
1. **When the waiting time is too short** — when the user's waiting time is less than 2s, use the **"loading" (Spin)** component instead of the **"progress bar"**.
2. **Operation progress cannot be quantified** — when the current operation progress cannot be quantified, use the **"loading" (Spin)** component instead.

### Layout
1. **Standard progress bar** — the progress description, icons, operation and other suggestions are on the **right side** of the progress bar.
2. **Circular progress bar** — the progress description, icons and other suggestions are in the **middle** of the circular bar.
3. **Mini progress bar** — when the progress description suggests hovering the progress bar, the **text bubble** is displayed.

### Copywriting Guide
1. **Concise** — data description mostly uses percentage form.
2. **Direct** — directly describe the current data and reduce redundant information.

### Interactive behavior
The progress bar will trigger different states according to different interaction behaviors. In addition to the default interactive behavior, when the use scene is complex, simple operations can be added to the progress bar as appropriate to improve the user experience, such as **deleting, canceling uploading, and re-uploading**.

### Related
- Spin

---

## Skeleton

Use gray blocks to occupy the loading data.

### Definition
Before the data is completely loaded, a simple page layout is shown to the user through a placeholder graphic.

### Anatomy
The skeleton screen is generally composed of a combination of **3 types of space-occupying graphics** in gray or neutral tones:
1. **Bar-shaped placeholder** — used to represent Chinese, English or numbers; multiple sizes.
2. **Circular placeholder** — used to represent avatars, logos, circular icons, etc.
3. **Square placeholder** — used to represent buttons, square icons, pictures, etc.; the size is not limited.

### Component Type

1. **Divided by content type** — text skeleton screens, skeleton screens with operations, skeleton screens with avatars, skeleton screens with pictures.
2. **Divided by color** — gray / neutral color skeleton screen and colored skeleton screen.
3. **With animation** — usually a faint gradual sliding effect, which can be changed to a wave animation, which is suitable for general-style monochrome scenes, and strengthens that the page is loading.

### When to use

1. **When the network is slow or the loading content is large** — use the skeleton screen to provide users with an expectation of the upcoming content, and solve the gap caused by a white screen or interface flickering while waiting for loading, such as:
   - When entering for the first time (not using it for the first time)
   - When a new page jumps
   - Downloading
   - Searching
2. **When the layout of the content area is fixed** — use the skeleton screen to show the outline of the content, such as lists, articles, and personal information.
3. **When the module information is temporarily vacant, but it needs to be occupied in advance** — this module can be used for display.

### Usage suggestions

1. **Ordered Loading Sequence** — the loading of data should ensure certain rules, for example, according to the order of module arrangement, primary and secondary order, etc. Minimize the time difference between loading different elements as much as possible to ensure a good user experience.
2. **Random Content** — used in the scene where the data is loaded for the second time, the webpage remembers the skeleton of the webpage, and the skeleton screen is more suitable when the content is random. It is not recommended to use placeholder graphics for fixed elements that have been cached, such as return, search and other operations, including fixed titles and other text.

### When not to use

1. **When the content layout and layout are not fixed** — there will be a huge difference between the outline and the content layout. Using a skeleton screen will not only give users a sense of smoothness and expectation, but will cause a gap.
2. **When there are empty pages in the content area** — it is not recommended to use a skeleton screen.
3. **When the loading time is less than 1 second** — it is not recommended to display the loading style. **When the loading time is more than 10 seconds**, it is recommended to provide user feedback and export of loading failure.

### Related
- Spin — The difference is that in general, the structure of the skeleton screen and the actual content is similar, so the appearance of the content will not be too abrupt. It can be considered that the skeleton screen is an upgraded version of the load.
