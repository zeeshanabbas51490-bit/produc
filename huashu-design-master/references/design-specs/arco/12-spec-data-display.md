# 12 — Spec: Data Display Components

> Source: `https://arco.design/docs/en-US/spec/...` (Avatar, Badge, Comment, Descriptions, Empty, List, Popover, Table, Tabs, Tooltip)

---

## Avatar

Used as an avatar; can be displayed in the form of pictures, icons or characters.

### Definition
Used to represent users or things, and supports the display of pictures, icons or characters.

### Anatomy

| Component | Description |
|---|---|
| **Avatar picture (required)** | Supports three types: pictures, Icon, and characters. Icon and character types can customize the icon color and background color. |
| **Icon button (optional)** | Icon buttons can be added to the avatar according to different scenes. There are two types: "mask" and "button". |

### Component Type

| Type | Description |
|---|---|
| **Single avatar** | Show alone, representing a single person or item. |
| **Avatar group** | Multiple avatars superimposed and displayed, representing multiple people or items. |

### Component Size — 4 sizes × 2 shapes

| Size | Height |
|---|---|
| Large | 64px |
| Normal | 40px |
| Small | 32px |
| Mini | 24px |

Two shapes: square or round. **It is recommended that the maximum rounded corners of the square avatar be 4px.**

| Scene | Recommended size |
|---|---|
| Display on the detail page | **Large** |
| List or table display | **Normal** |
| Display in drop-down menus | **Small** |

### When to use
- **Auxiliary information positioning** — use the avatar to help quickly find and locate people or items in the list.
- **Representing a group** — represent group information through an avatar group.
- **Indicates account information** — the current login account information is indicated by the avatar.

### Layout
A single avatar can be displayed in combination with copywriting such as name and description.

### Related
- Tag
- Tooltip

---

## Badge

Badge normally appears in the upper right corner of the icon or text to prompt important information.

### Definition
It usually appears in the upper right corner of the icon, avatar, and copy, and is used to display the number of messages that need to be processed, or to remind the user to deal with it through eye-catching visual forms.

### Anatomy

| Constituent | Description |
|---|---|
| 1. Background container | The container used to hold the content. |
| 2. Content | Can be icons or characters (numbers, English, Chinese), usually indicating the number of unread messages or the type of status. |

### Type — 4 kinds

| Type | Description |
|---|---|
| **Dot Badge** | No specific quantity, or the specific quantity is weakened. Reminder for content, function, status or dynamic update. |
| **Digital Badge** | There is a specific quantity. The **maximum value is usually displayed as 99+ or 999+** according to the scene. |
| **Text Badge** | Show specific reminder copy to attract or emphasize users' attention. The copy is simple and easy to understand, **try to be less than 4 words**. |
| **Custom Badge** | The content is an icon or a custom pattern, usually used to display user rights, discounts, and promotions, and appears around the avatar and ID. |

### When to use
Badge is usually used to reflect the count, such as the number of objects, events, or unread items, or to display the status of reminders.

1. **The dotted logo appears in the upper right corner of the message icon** to remind users of new message content. Recommended rule: **take the center of the icon as the center of the circle, and find the 45° intersection of the upper right corner as the center of the logo**.
2. **A digital logo or dotted logo appears in the upper right corner of the avatar** to remind the user of new information.
3. **The dotted logo appears in the upper right corner of the tab**, or on the right side of the text in the navigation bar, indicating that there is a new content update.
4. **The status logo is generally used in the form or details page**, **avoid using it alone**.

### When not to use
1. The number of logos can be used in a small amount in the viewing area to avoid the large number of logos in the viewing area, which will affect the reading of information.
2. Logos at the same functional level **use the same style** to avoid ambiguity caused by using different styles at the same functional level.
3. The logo should **not obscure user information a lot**, and avoid overlapping with other information.
4. **Provide status updates about a piece of information or operation, avoid using multiple reminders at the same time.**

### Layout
1. The logo should be located in the **upper right corner** of the icon, avatar, button, text.
2. Dot type logo should be used with text, usually used in tables or details pages.

### Content
Numbers in digital logos: it is recommended that **no more than four numbers**; more can be indicated by `99+`, `999+`, or `new`.

### Interaction
- Logos are often used to reflect counting and new content reminders. They are **not clickable**.
- When the content changes or the user's operation changes, the logo status is **automatically refreshed**.
- **Message reminder**: the logo disappears or the number is reduced after processing.
- **Status logo**: after the service is activated, the status changes.

### Related
- Tag

---

## Comment

Display a comment.

### Definition
Feedback, evaluation and discussion of content.

### Anatomy

| Component | Description |
|---|---|
| 1. Avatar (required) | It can be the system default avatar or a user-defined avatar. |
| 2. Author's name (required) | Generally a user-defined account. |
| 3. Time (required) | Shows the time when the comment was posted. |
| 4. Comment content (required) | The text of the comment content posted by the user. The text usually contains text and emoticons. |
| 5. Operation (optional) | It can include likes, favorites, and replies. |

### Component Type

| Type | Description |
|---|---|
| 1. **Basic comment** | A basic comment component with author, avatar, time and operation. |
| 2. **Nested comments** | Comments can be nested, generally used when replying to comments. |
| 3. **Use with the list** | Display the comment list with the list component. |
| 4. **Use with the reply box** | Improve the interactivity with the reply box. |

### Interactive behavior
- **Hover Trigger** — hover the mouse over the operation button, and a background color will appear at the bottom of the button for feedback.
- **Click to trigger** — click the like and favorite buttons, the linear icon becomes a face icon; click the reply button, the comment appears in the embedded input box.

### When to use
The comment component can be used to discuss things, such as pages, blog posts, questions, and so on.

### Related
- List
- Input

---

## Descriptions

Generally used to display information on the detail page.

### Definition
Display multiple read-only fields in groups; generally used to display information on the detail page.

### Anatomy

| Component | Description |
|---|---|
| 1. Title (optional) | Summarize the information content of the description list. |
| 2. Content (required) | Content text can be displayed as one or more lines. |
| 3. Border (optional) | Description list can have border and background color. |

### Component Type

| Type | Description |
|---|---|
| 1. **Simple display** | Single-column / multi-column description list style without borders. |
| 2. **Display with border** | List with border and background color. |

### Component Size — 5 sizes
- **Simple descriptions**: line spacings of 2 / 4 / 8 / 12 / 16 px.
- **Bordered descriptions**: row heights of 26 / 28 / 32 / 36 / 40 px.

### When to use
Simply display multiple read-only fields in groups, which are generally used for information on the details page.

### Layout
- There are four arrangement modes: **horizontal arrangement, vertical arrangement, horizontal arrangement in a row, and vertical arrangement in a row**.
- Label text can be set to **left, right, or vertical arrangement**.
- Support **responsive** arrangement.

---

## Empty

A state in which the current scene has no corresponding data content.

### Definition
Refers to a state in which the current scene has no corresponding data content.

### Anatomy
The empty state consists of:
1. **Custom icon / custom illustration (optional)** — a picture or icon that matches the current scene.
2. **Text (optional)** — a brief description of the current status, which can also be used to guide user behavior.
3. **Button / text link (optional)** — a guided operation to change the current state.

### Component Type — 4

| Type | Description |
|---|---|
| **1. Text type** | Plain text prompt; less interference to users, but not easy to attract users' attention. |
| **2. Customized illustrations + text styles** | Illustrations and text descriptions that fit the current scene; strong emotional expression, attract users' attention, and help improve product image, but more disruptive to users. |
| **3. Customized icon + text type** | The icon plus text description that fits the current scene is easy to understand and easy for users to discover; but little difference from other products and lacks emotional expression. |
| **4. Customized illustrations / customized icons + button type** | Icons / illustrations that fit the current scene and buttons that guide users to operate, highlight guiding users to perform other operations, minimize the cost of understanding the illustrations bring to users, and improve use efficiency. |

### When to use
When the user performs an operation and does not display the data (e.g. when the search has no results).

1. **Text type** — when the controls on the page have no content, such as drop-down search, accordion, folding panel, shuttle box, drop-down menu, etc.
2. **Custom icon + text type** — when there are other content on the page and there is no data in a certain component or module, such as empty form, empty data graph, etc.
3. **Customized illustration + text type** — when there is no content on the page, such as no data on the page, network connection failure, no permission, 404, 405, etc.
4. **Customized icon / illustration + button type** — to help users get rid of the empty state, provide export or other function links.

### Layout
- Most icons / illustrations and text adopt **top and bottom** layout.

### Copywriting Guide
- When there is information about emotional temperature, such as icons or illustrations, the empty state will feel better.
- To help users get rid of the empty state and enter the place where they can be operated, it is recommended to **highlight the actions that the user can take**.
- The text description recommends using a **guiding tone** instead of blaming and telling.
- It is recommended that non-visual information is clear and clear, and **illustrations and icons are only auxiliary functions**.

### Related
- Button
- Link

---

## List

The most basic list display; can carry text / pictures / paragraphs, often used in the data display page.

### Definition
A list is a group of text or graphics, which can contain icon buttons or text buttons to aggregate the same type of content.

### Anatomy

1. **Image elements (optional)** — such as icons / pictures, to help users locate the information they need to find more easily.
2. **Body content (required)** — main content; the text can be displayed in one or more lines.
3. **Action button (optional)** — icon button or text button to operate on the contents of this row.

### Component Type

| Type | Description |
|---|---|
| 1. **Basic list** | Suitable for general abbreviated content, including avatars, titles, texts, buttons. |
| 2. **Module list** | A list suitable for rich content, with more pictures and texts. The button can be placed below the content for easy display. |
| 3. **Grid list** | A list suitable for short text; can be displayed in multiple columns for better use of space. |

### Component Size — 3 sizes

Row heights: **40px, 48px, 56px**, can be selected according to business needs.

### Component Status — 3 loading methods

| Type | Description |
|---|---|
| 1. **Scroll loading** | Suitable for information flow pages; more information can be loaded without manual operation by the user, allowing users to be immersed in the content for continuous browsing. |
| 2. **Click the button to load** | Suitable for information flow pages; requiring users to manually load more information. |
| 3. **Pagination loading** | Suitable for background operation management; convenient for fast page turning and query of content long ago. |

### When to use
Aggregate similar information content for **quick browsing and query**.

### When not to use
1. When the list contains multiple types of content and requires complicated background classification, filtering and management, it is recommended to use **Table** instead of List.
2. When the list is more prominent "category" rather than "specific content itself", and similar content has a clear category title, it is recommended to use **Fold panel** instead of List.

### Layout
Important information in the list is placed on the **left**, and secondary information is placed on the **right**.

### Copywriting Guide
1. The title of the list should be as short and clear as possible, and the title should not exceed one line.
2. If the copy is truncated (e.g. the ellipsis is used after three lines), use the **text bubble** to display the entire content after the mouse is hovered.
3. If the list contains action buttons, **avoid the button text being too long** and avoid more than three buttons; if the business requires multiple buttons, the secondary buttons can be collapsed.

### Related
- Table

---

## Popover

A floating card popped by hovering, focusing, or clicking on an element.

### Definition
When the mouse hovers, focuses, or clicks on a component, a bubble-like card floating layer will pop up. You can operate on the elements on the card.

### Anatomy
The bubble card component is composed of:
1. **Background (required)** — the background of the bubble card.
2. **Content (required)** — the content of the bubble card (such as title, paragraph, link, button, etc.).

### Component Type

| Type | Description |
|---|---|
| **Text type** | The bubble content is a card with plain text, which is simple to operate and improves efficiency; mostly used for noun interpretation, message prompts, etc. |
| **Button / link type** | Cards with buttons or links in the bubble content, which have less interference to users and reduce mis-clicks, but may interfere with the user's operation process; mostly used for secondary confirmation, prompting and so on. |

### When to use
- Used when users need **more additional information**.
- **Difference from "Tooltip text bubble"** — when the mouse moves into the bubble card, the user can **operate the elements on the card**, so it can carry more complex content, such as links or buttons.

### When not to use
- Don't put too much content in the bubble card.
- Don't put **key information** in bubble cards.

### Layout — 12 directions
Card bubbles support **12 different directions**: upper left, upper, upper right; lower left, lower, lower right; left upper, left, left lower; right upper, right, bottom right.

### Copywriting Guide
Since the bubble card floating layer is a lightweight container, **avoid excessive complexity and variety of card content elements**, causing visual burdens and affecting efficiency.

### Interactive behavior — 3 triggers
1. **Hover** — hover the mouse over the trigger container to exhale the bubble card, move the mouse out of the trigger container, the bubble card disappears.
2. **Click** — click the trigger container to exhale the bubble card, click the trigger container again / click other areas of the page, the bubble card disappears.
3. **Focus** — focus the trigger container to exhale the bubble card, the content area of the bubble card gets the focus / click on other areas of the page, the bubble card disappears.

### Related
- Tooltip

---

## Table

Used for data collection, display, analysis, and processing.

### Definition
A table is a structured display of information in the form of rows and columns; convenient for users to view and analyze data.

### Anatomy

1. **Header (required)** — indicate the information category of this column. Can also place some sorting, filtering and other operation buttons in the header.
2. **Cell (required)** — the main body of the table consists of multiple cells. Cells support text, icons, buttons, labels, radio boxes, check boxes and other elements.
3. **Line and column dividing line (optional)** — separate information visually.

### Component Type

| Type | Description |
|---|---|
| **Basic table** | Consists of headers and cells, without other expansion operations, the most basic display of data. |
| **Fixed row table** | Display incomplete scenes at a fixed table height. A scroll bar appears to be previewed by sliding. |
| **Fixed column + row table** | Fix important information columns and rows; you can slide up and down, left and right to view other content. |
| **Single / multiple selection form** | Single or multiple selection is possible for the form. |
| **Expandable table** | Table rows can be expanded to show more information. |
| **Tree table** | When the data has a clear hierarchical relationship, you can use the tree table. |

### When to use
1. **When data needs to be displayed** — when there is a large amount of structured data that needs to be displayed, tables can be used to display the data in an orderly manner, more conducive to users' acquisition of data.
2. **When you need to perform complex operations on the data** — when you need to sort, search, filter, etc., use the table component to facilitate the operation.
3. **When data needs to be compared, summarized and classified** — table components make it easy to compare information and facilitate users to quickly query the differences.

### When not to use
- **In the case of separate options and corresponding options** — use a **list** component instead of a **table** component.

### Layout
1. **Complex global operations** are generally at the head of the table, such as filtering, sorting, searching, etc.
2. **Splitting method** — no dividing line, dividing line, zebra crossing, etc.

### Copywriting Guide
1. **High legibility** — the text description in the form should be as short as possible and highly legible.
2. **Direct** — directly describe the information without adding decorative words.

### Interactive behavior
1. In the table, you can check and interact through single-select boxes and multiple-select boxes.
2. If the information in the form is editable, click to interact with it.
3. When the table information is still loading, the feedback of loading animation can be displayed.

### Related
- List
- Icon

---

## Tabs

Organize content in the same view, and view content one view at a time. You can switch tabs to view other content.

### Definition
A tab page is a single-selection component that organizes similar content in the same view. The tab allows users to switch between different subtasks, views, and modes at the same level, which has the effect of **global navigation**.

### Anatomy

1. **Label (required)** — a short text description (with icons if necessary), used to summarize the content in the corresponding view, and at the same time as a button to switch views. It is recommended that **each label does not exceed 4 Chinese characters**. **Display no more than 7 tabs at a time**.
2. **Content area (required)** — display the content corresponding to the selected label; the content format is not limited, and the area size depends on the amount of content and the page layout.
3. **Slide button (optional)** — when the page space is insufficient, some labels will overflow the container. Use the slide button to slide left and right or up and down to display the remaining labels.
4. **Add & Close button (optional)** — in scenarios where custom tabs are supported, you can delete and delete tabs by adding and closing buttons.

### Component Type

| Type | Description |
|---|---|
| **Default tab page** | The selected tab page is indicated by the underline identification and the color change. |
| **Text tab page** | Lightweight tab page type, only through the text color change to indicate the selected tab page, suitable for secondary content modules when the page has a lot of information. |
| **Tab tab page** | Add a background container to the label text, suitable for scenarios where important tab pages are emphasized or the content area is large. |

### Component Size — 4 sizes
- The large size is often used in the header area, and the small size is often used in small containers such as bullet frames.
- The default text of the label is **14px**, and **12px can be used when the page space is insufficient**. The text size of the same group of tab pages needs to be the same.

### Component Status
According to different states, the tags in the tab page can be divided into: **selected state, default state, disabled state, and focus state**.

### When to use
1. **When displaying content of the same level but different categories** — when the content to be displayed is at the same level but different categories (e.g. a collection of pictures of animals), using tabs can display content by category more clearly.
2. **When the total amount of information is too much** — when the amount of information on the page is too much (e.g. the details of class personnel), consider using tabs to streamline the amount of information the user obtains at a time, and help the user to focus more on the content currently displayed. When the amount of information is small, use the form of components such as lists.

### When not to use
1. **When content cannot be clearly categorized by tags** — the content under each label needs to be clearly different from the content under other labels. The category should not use the tab page, so as not to cause misunderstanding of the content by users.
2. **Scenarios that need to be compared** — when you need to compare multiple pieces of content, it is more convenient to compare the differences by spreading the content on the interface. At this time, tabs should not be used.
3. **When the content has a fixed reading order** — when the content is expected to be read or interacted in a fixed order (e.g. when booking a performance ticket), tab pages should not be used.

### Layout
According to the position of the label, the label page can be divided into **up and down layout** and **left and right layout**.

### Copywriting Guide
1. **Strong summary** — the label text needs to use concise and direct strong summary words, which can accurately summarize the content contained under the label.
2. **Clear meaning** — there must be obvious meanings between the label texts, and no ambiguity is caused.

### Interactive behavior
Labels will trigger different states according to different interaction behaviors. When there is a label overflowing the component container, the remaining labels are displayed by sliding the button left and right or up and down (when the device is a touch screen, it needs to support touch sliding).

### Related
- List
- Menu

---

## Tooltip

A simple text popup tip.

### Definition
When the mouse is hovered or the keyboard is focused on a UI element (such as a button, icon, etc.), a simple text prompt pops up around the element to display the auxiliary information of the element.

### Anatomy

1. **Bubble box (required)** — a container that carries text, so that text can be displayed more clearly. It is recommended to bring an **arrow**, which points to the target element.
2. **Text (required)** — simple descriptive text as auxiliary information for the target element. It is recommended that there be **no more than 4 lines and no more than 20 Chinese characters per line**.

### Component Type

| Type | Description |
|---|---|
| **Function guide class** | Used to explain the function, meaning or status of a UI element, such as the description of the icon function. |
| **Expand the information category** | Further expansion and definition of existing information or elements, such as explanation of the meaning of words in paragraphs. |

### Component Size
- The text is recommended to be **14px**, and the size can be increased or decreased as needed (not less than 12px is recommended); a uniform size is recommended for the same business.
- The bubble box has appropriate margins on the basis of the content. It is recommended that the **left and right margins be 12px**, and the **minimum height of a single line is 30px (mini size, try for small scenes or digital information)**, and the **default is 38px**. The upper and lower margins are the same, and the left and right margins are the same. A uniform size is recommended for the same business.

### When to use
1. **Show brief helpful information** — when the user does not understand a UI element or wants to get more information.
2. **Enhance the sense of certainty of the interaction** — when the user interacts with the interface, the text bubble can help the user to enhance the sense of certainty of the effect of the interacted elements.
3. **When the page location is limited** — when the page location is limited, some UI elements need to appear in a simplified form (e.g. a separate icon), combined with text bubbles can help reduce complex information on the page.

### When not to use
1. **Display important information related to the task** — don't put the important information needed to complete the task in the text bubble; the important information should not be hidden, and should always be displayed directly on the page.
2. **Show repetitive or redundant information** — when the meaning of the target element is obvious, there is no need to use text bubbles. Do not display information that overlaps with the target element in the text bubble.
3. **Display complex information** — the content in the text bubble should be simple and straightforward, the overall text should not be too long, and complex information such as pictures should not be displayed. When you need to display complex information, consider using a **dialog box (Modal)**.
4. **Display interactive information** — the text bubble should not carry interactive operation information. When you need to show the operation, consider using a **bubble card (Popover)**.

### Layout
1. The text bubble supports **12 different directions**, namely: top left, top, top right, bottom left, bottom, bottom right, top left, left, bottom left, top right, right, bottom right.
2. Determine the position of the text bubble according to the **line of sight flow and page layout restrictions** to prevent the text bubble from obstructing relevant information and interrupting the workflow. It is recommended to adopt a **unified layout within the same business**.

### Copywriting Guide
1. **Concise** — the text description should be as short as possible.
2. **Direct** — directly describe the information without adding decorative words.

### Interactive behavior
1. When the mouse is hovered or the keyboard is focused on the target element, the text bubble will appear **immediately**.
2. When the mouse or keyboard moves out of the target element, the text bubble disappears **immediately**.

### Related
- Popover
- Modal
