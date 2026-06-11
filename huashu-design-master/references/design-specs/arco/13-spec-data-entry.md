# 13 — Spec: Data Entry Components

> Source: `https://arco.design/docs/en-US/spec/...` (Cascader, Checkbox, Input, Radio, Select, Transfer, Upload)

---

## Cascader

Display options in a multi-level cascading dropdown component.

### Definition
Cascading selection means that when the number of Select options in the selector is large, the options are separated by multi-level classification to facilitate user selection.

### Anatomy

| Component | Description |
|---|---|
| 1. Selector (required) | It can only support selection, or it can support direct search options and select. |
| 2. Drop-down panel (required) | There are multiple levels of menus in the same floating level. When each level is selected, the results of the options need to be fed back to the selector. |

### Component Type

| Type | Description |
|---|---|
| 1. **Cascade selector single selection** | Hover or click on the parent to pop up the options of the child; in the first case, you can select the last child to complete the selection, and in the second case, you can select the parent option to complete the selection. |
| 2. **Multi-select cascade selector** | Multiple options can be checked, and the checked options are fed back to the input box in the form of labels. |

On the basis of the above classification, additional functions can be added, such as: **search options and select**.

### Component Size
Four sizes: **mini 24px, small 28px, default 32px, large 36px**.

### Component Status

1. **Common status** — default, hover, active.
2. **Move into and expand** — move into and expand the lower-level menu, click to complete the selection.
3. **Dynamic loading options** — if there is a network delay, etc., use the dynamic icon to display the loading options.
4. **Options disabled** — the disabled options are grayed out, and the disabled icon appears when the mouse is hovered over the disabled options.

### When to use
1. You need to choose from a set of related data sets, such as provinces, municipalities, company levels, classifications of things, etc.
2. When selecting from a larger data set, use multi-level classification to separate it for easy selection.
3. Compared with the **Select selector** component, the selection can be completed in the same floating layer, which has a better experience.

### Layout
The top of the drop-down panel is aligned, and the different levels of the panel maintain the same height to maintain the consistency and smoothness of the operation.

### Copywriting Guide
**The level must be in line with conventional cognition** — for example, address selection can be classified by provinces, cities, and districts.

### Related
- Dropdown
- Select

---

## Checkbox

In a set of data, the user can select one or more data through the Checkbox.

### Definition
When there are multiple options to choose from in the list, and the options are not mutually exclusive, check box components can be used.

### Anatomy

| Composition | Description |
|---|---|
| 1. Check box | Show current status. |
| 2. Checkbox label | Describe the information you want to select or deselect. |

### Component Status
Includes **unselected, focused, selected, and disabled** four states. **Disabled is divided into unselected disabled state and selected disabled state.**

The default state of the check box is that **no option is selected**.

### When to use
If multiple options can be selected from the list, check boxes should be used.

- **Filtering or batch processing operations** — used to filter data in pages and menus, and perform batch operations.
- **Terms and conditions level** — turn the checkbox on or off to indicate whether the user agrees to these terms.

### When not to use
- When **only one option** is allowed in the list, use the **radio button**.
- For settings that take effect **immediately** after the user changes, use the **switch**.

### Component Layout

**Alignment** — if there is a grouping checkbox, it can be arranged horizontally or vertically.

For long text labels that need to be wrapped, the check box is **always aligned with the top of the text label**.

**Checkbox group** — check boxes can have a parent-child relationship with other check boxes:
- After selecting the parent option, **all child checkboxes are selected**.
- If the parent checkbox is not checked, all child checkboxes are not checked.
- If **some (but not all) child checkboxes are selected**, the parent checkbox becomes an **indeterminate checkbox**.

### Interactive behavior
**Mouse Status** — the user can click the **check box and the check box label** to trigger the target option.

### Related
- Radio
- Switch

---

## Input

The basic form components, expanded on the basis of native controls; can be used in combination.

### Definition
When the cursor is in the input box, the basic form component that allows the user to enter or edit text content. Can be combined with input box, search box, drop-down box, date picker, etc. flexibly.

### Anatomy

1. **Container (required)** — a container carrying text content, which improves the discoverability of the input area by wrapping the text and contrasting the color with the text. The color and thickness change of the container edge is used to indicate the **current state** of the input box (such as: activation, error, success).
2. **Label text (recommended)** — a short description text on the top or left side of the container, used to explain what needs to be entered, and try not to exceed **6 Chinese characters**. It is recommended that the label text is always displayed, and it can be omitted only when the page space is insufficient.
3. **Auxiliary text (recommended)** — the helpful text at the bottom of the container dynamically displays relevant information that can help the user complete the input (such as content recommendation, character limit, error prompt), generally without punctuation declarative sentence, it is recommended to have at most one line.
4. **Placeholder text (recommended)** — secondary prompt text in the container, providing prompts or examples related to the input content, generally declarative sentences without punctuation marks, and should not contain important tasks required to complete the task information. When the user starts typing in the input box, the placeholder text disappears. The placeholder color should be obviously different from the actual input text.
5. **Prefix icon (optional)** — used to describe the content and format that can be entered in the input box (such as phone number, date icon).
6. **Suffix icon (optional)** — has various functions according to different scenarios. Common scenarios are: 1) error prompt, can be combined with the error prompt in the auxiliary text; 2) content clear button, click to clear the content entered in the input box; 3) voice input button, click to trigger the voice input function; 4) password hide button.
7. **Front and rear tags (optional)** — preset content added before and after the input box. Common tags include information before and after the URL and counting units.

### Component Type

| Type | Description |
|---|---|
| **Single-line input box** | Only one line of text can be input. When the input exceeds the input box, the content is truncated. |
| **Multi-line input box** | A highly adaptive input box that supports the input of multiple lines of text. When multiple lines of text are input, the input box container expands downward with the content. |
| **Text field** | A multi-line text input box that can adjust the width and height by dragging the lower right corner adjustment icon. |

### Component Size
1. The input box container generally has the following **four default heights: 24px (mini), 28px (small), 32px (medium), 36px (large)**. It is recommended to use a uniform height within the same business.
2. The length of the container should meet the user's expectations, and it should be guaranteed that the typical characters can be displayed directly.
3. The recommended text is **14px**, and the recommended icon is 14px. The size can be increased or decreased as needed (not less than 12px is recommended). A uniform size is recommended for the same business.
4. To ensure that the information outside the container is strongly related to the container, the label text and auxiliary text should be close to the container itself, and the **default spacing is 4px**.

### Component Status — 8 states
**Default state, focus state, selected state, completed state, disabled state, loaded state, successful state, and error state.**

### When to use
1. **When the input content has a high degree of freedom** — when the user input content is unpredictable or has a high degree of freedom (e.g. collecting user suggestions), use the input box.
2. **When direct input is simpler** — when direct input is more convenient and simple than using other data input components (e.g. inputting the user's own birthday), use the input box.
3. **When the user wants to copy and paste** — when it is more convenient for users to input by copying and pasting (e.g. express address information), use the input box.

### When not to use
1. **When a specific data format needs to be input** — when the user is required to input data in a specific format (e.g. date interval), consider using a **date picker**, the input box should not be used.
2. **When the user has a heavy input burden** — when the user does not know what to input or the input has a heavy burden (e.g. airport name), consider using a **drop-down menu**, the input box should not be used.
3. **When there are limited options** — when the user needs to choose from the limited options (e.g. gender), consider using the **radio box**, the input box should not be used.

### Layout
1. The label text position can be divided into **left alignment, right alignment and top alignment** depending on the overall page layout. It is recommended to adopt a unified layout within the same business.
2. There needs to be a **clear separation space** between the input box components to prevent the confusion of the upper and lower prompt information.

### Copywriting Guide
1. **Concise** — the text description should be as short as possible.
2. **Direct** — directly describe the information without adding decorative words.

### Interactive behavior
The input box will trigger different states according to the different interaction behaviors. In addition to the default interaction behavior, in order to make the input behavior more smooth and efficient, the following interactions can be added as appropriate:

1. **Auto-completion** — by reducing the amount of typing, auto-completion can reduce the burden of user input and memory, and reduce errors.
2. **Grammar Assistant** — through the function of automatically detecting and correcting grammar, it can reduce the occurrence of errors in the input process.
3. **Field mask** — use appropriate field mask rules to control the data input format, help users focus on the input itself and find errors more easily (e.g. when entering a bank card number).
4. **Keyboard adaptation (mobile terminal)** — when using the input box on the mobile terminal, provide an appropriate keyboard format according to the data type.

### Related
- Form
- InputNumber

---

## Radio

In a set of related and mutually exclusive data, the user can only select one option.

### Definition
Choose an option from a set of mutually exclusive options.

### Anatomy

1. **Title text (optional)** — describe the option group or provide a selection guide.
2. **Radio button (required)** — the button is usually a circle, representing data input and task setting. By default, an option is selected to indicate the current status.
3. **Option text label (required)** — describe the information to be selected or deselected. In addition to the description, it can also be used as an operation hot zone. When the user clicks on the label, the corresponding radio button will be selected.

### Component Type
Types: 1. **Basic type**, 2. **Plain text type**, 3. **Button type**, 4. **Icon combination type**.

### Component Status
States: **selectable state, focus state, and disabled state**.

1. **Optional** — contains the default options and the currently selected items. After clicking other options, the current options will be cancelled.
2. **Focus state** — the state when the frame is focused.
3. **Disabled state** — including unchecked disabling and selected disabling.

### When to use
1. **Only 1 option from a set of options is allowed** — often used to change from one setting to another in a menu, page or component; the radio button component is placed on the whole page, modal pop-up window or expanded panel in the form.
2. **All options need to be displayed visually**, when comparing between options.

### When not to use
1. If the user can **select multiple options** from the list, it is recommended to use the **check box**.
2. The number of options in the radio button is generally between **2–5**. When the number of options is particularly large, it is recommended to use the **selector or drop-down menu** to display.

### Component Layout

**Arrangement** — horizontal or vertical, text label generally appears on the **right side** of the radio button input.

**Text overflow** — when the text label is too long, it is allowed to wrap to the second line. It is **not recommended to truncate** the radio button label text with ellipsis, and the text should be left-aligned on the right side of the radio button, and the selection control should be aligned with the top of the text label.

### Copywriting Guide
1. It is recommended to use **clear and concise** text labels to clearly state the results that will appear after selecting the option.
2. The length of the text labels should be **approximately equal**.
3. If you need the unselected state, it is recommended to consider adding the "None" option.

### Interactive behavior

**Default selection** — in a group of radio buttons, you can set a **default option**; this option should be the most likely to be selected or the safest option. When the user selects a new item, the previous selection will be automatically deselected.

**Trigger form** —
1. **Mouse** — the user can directly click the radio button to input or click the radio button label to trigger the item.
2. **Keyboard** — the user can switch between radio button input by pressing the **up or down arrow key**. When the marquee input has the focus, the user can press **Space** to trigger the change of state.

### Related
- Checkbox
- Select

---

## Select

When users need to select one or more from a group of similar data, they can use Select to click and select the corresponding item.

### Definition
Used to select one or more values in a set of options; often used in form filling and data filtering.

### Anatomy

| Composition | Description |
|---|---|
| **Text label** | High-level summary of option content. |
| **Selection box** | A container for the selected options and also a trigger for the drop-down panel. |
| **Drop-down panel** | A container that holds all options. The height of the drop-down panel can be controlled according to the number of options. When the options are too much to scroll, it is recommended to **display 50% of the height of the last menu item**. |
| **Asterisk** | Indicate that the entry is required; generally located on the left side of the text label. |

### Component Type — 3

| Type | Description |
|---|---|
| **Basic selector** | The simplest selector, generally only supports selecting one option. |
| **Multiple selection selector** | Allow users to select multiple options from a list. |
| **No border** | A selector type that weakens the concept of a select box, with a more concise and compact style. |

In practical applications, the function of the selector can be expanded: **Menu grouping, Search, Can be cleared**.

### Component Size
The selector can be divided into **4 sizes**: 1) Mini 24px, 2) Small 28px, 3) Medium 32px, 4) Large 36px.

### When to use
Mainly used for **form filling (entry) and attribute selection (filtering)** scenarios.

- **Form Filling** — only legal options are displayed in the drop-down panel, preventing users from entering incorrect data. Use **asterisks reasonably**, keep **placeholder text** concise, and define **selection box width** by option length.
- **Attribute selection** — users can select a value from the menu, often with information blocks such as lists and tables as information filtering.

### When not to use
The advantage of the drop-down menu is to hide the content of the options, keep the main interface concise, avoid confusion, and at the same time use selection instead of input to improve user efficiency. When the actual scene does not reflect these two advantages, it is not recommended.

- **Avoid using selectors to carry too few options** — when the number of menus is small, use the selection box directly on the main interface. **Use marquee tiles when there are less than 5.**
- **Avoid using selectors to store data that is very familiar and simple to users** — e.g. the user's date of birth, month or year, using the selector may bring more work to the user.

### Layout
Two main layout methods: **Top and bottom** (label and selection box are laid out up and down) and **Left and right** (label and selection box are laid out on the left and right).

- Top and bottom layout: suitable for long text labels or use in English scenes, the disadvantage is that the visual movement lines are more complicated.
- Left and right layout: the more common layout method; the visual movement line is simpler, the disadvantage is that it is easy to cause waste of horizontal space and cause the form to be too long.

### Related
- Cascader
- TreeSelect
- Dropdown

---

## Transfer

A two-column multi-select component that moves elements from one column to another in real time.

### Definition
The two-column multi-selection component is divided into **candidate area** and **selected area**, allowing users to instantly move data from one column to another in an intuitive way to complete the interactive behavior of selecting or removing data.

### Anatomy

| Element | Description |
|---|---|
| **To-be-selected box (required)** | The container on the left side of the component, used to carry the list of data to be selected. |
| **Check box (required)** | The container on the right side of the component, used to hold the selected data list. |
| **Data list (required)** | The data content in the to-be-selected box and the selected box. The content format can be multiple selection, tree selection and table according to different scenarios. |
| **Select button (required)** | The button located between the to-be-selected box and the selected box. After selecting data in the to-be-selected box, click this button to select the selected item to the selected box. |
| **Delete button (required)** | Check the secondary button next to the data in the box; click to delete the corresponding data. |
| **Cancel button (optional)** | The button located between the to-be-selected box and the selected box. After selecting data in the selected box, click this button to undo the selection back to the to-be-selected box. |
| **Header inside the box (optional)** | The area at the top of the to-be-selected box and the selected box. This area has a title, all options, and a counter according to the content that can be included in different scenarios. |
| **Footer in the box (optional)** | The area at the bottom of the to-be-selected and selected boxes. This area includes a pager, reset button, and clear button according to the content that can be included in different scenarios. |

### Component Type

| Type | Description |
|---|---|
| **Two-way shuttle box** | Supports data exchange between to-be-selected and selected boxes; the **default** form of data shuttle. |
| **One-way shuttle box** | Only the data in the to-be-selected box can be selected to the selected box. |

### Component Size
- The size of the data shuttle box is determined according to the number of data and the page layout. **By default, 5 data options are displayed at a time.** The to-be-selected box and the selected box need to maintain the same height and length.
- The length should ensure that the typical characters can be directly displayed.
- The recommended text size is **14px** (not less than 12px is recommended).

### Component Status
Options are divided into: **default state, focus state, selected state, disabled state**.

### When to use
- **When you need a clearer display of the selected content** — the data shuttle box displays more option information in an intuitive way, which is convenient for users to understand the selected content in real time and increase the user's sense of certainty.
- **In the formal task scenario** — compared with the drop-down box selection, the data shuttle box is more solemn, which can reduce errors caused by information hiding, and is suitable for formal task scenarios such as approval.

### When not to use
- **When the page location is limited** — compared with the selector and tree selection, the data shuttle box occupies a larger page space. When the page location is limited, it is not recommended.
- **When frequent selections are required** — the interactive form of the data shuttle box is more complicated. When users are required to make frequent selections, it is not recommended.

### Interactive behavior
- **Select** — after checking the data in the to-be-selected box, click the select button. In simple mode, you can directly click the option to move.
- **Cancellation** — under the component type that supports two-way selection, after checking the data in the selected box, click the cancel button. In simple mode, you can directly click the option to cancel.
- **Movement sequence** — when the scene requires it, support **drag and drop** the data list to move in sequence.

### Related
- Select
- TreeSelect

---

## Upload

Upload file by selecting or dragging.

### Definition
Users can transfer files or submit corresponding content.

### Anatomy

| Component | Description |
|---|---|
| 1. **Upload trigger (required)** | Click the upload trigger to open the local folder to select the file or folder to upload. |
| 2. **Upload content (required)** | The display form after upload, including text, picture list, picture wall, custom style, etc. |
| 3. **Delete button (optional)** | Used to delete files during or after uploading. |
| 4. **Upload status (required)** | Display file upload progress. |

### Component Type — Classification by upload interaction

| Type | Description |
|---|---|
| 1. **Basic style** | The user clicks the button to pop up the file selection box. |
| 2. **Picture upload** | Click to upload the picture; you can limit the format and size of the picture uploaded by the user. |
| 3. **Drag and drop upload** | Drag the file into the designated area to complete the upload; click to upload is also supported. |
| 4. **Manually trigger the upload** | After the file is selected, the upload will not be automatically triggered; you need to manually click the button to trigger the upload. |

### Component Type — Classification by display style after upload

| Type | Description |
|---|---|
| 1. **Text style** | The icon, file name and format will be displayed after the file is uploaded successfully. |
| 2. **Picture list style** | After the picture is uploaded successfully, the thumbnail, picture name and format will be displayed. |
| 3. **Picture wall style** | After the picture is uploaded successfully, the thumbnail will be displayed in the list. |
| 4. **Customized styles** | The picture wall card styles are more abundant; can include thumbnails, picture names, previews, deletes, etc. |

On the basis of the above classification, additional functions can be added: **Verify before upload, verify before removal, crop before upload, limit the number of uploads, limit the size of uploaded files**.

### Component Status

- **Common status** — default status, mouse hover status, click status, disabled status.
- **Uploading process status** — uploading successfully, uploading failed, uploading.

### When to use
Uploading is the process of publishing information (webpages, texts, pictures, videos, etc.) to a remote server via a webpage or upload tool.

- When one or some files need to be uploaded.
- When it is necessary to show the progress of the upload.
- When you need to use **drag and drop** interaction.

### Related
- Button
- Progress
