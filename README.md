# Swipe Action Directive

A simple "swipe to confirm" directive for AngularJS that can be easily integrated into any project.

## Installation

### Bower
```bash
bower install https://github.com/ppicapietra/swipe-action-directive.git
```

### Manual
Download the files from the `dist` folder and include them in your project.

## Usage

### 1. Include the files

```html
<!-- CSS -->
<link rel="stylesheet" href="bower_components/swipe-action-directive/dist/swipe-action-directive.css">

<!-- JavaScript -->
<script src="bower_components/swipe-action-directive/dist/swipe-action-directive.js"></script>
```

### 2. Add the module to your app

```javascript
angular.module('myApp', ['ppicamodules']);
```

### 3. Use the directive

```html
<swipe-action 
    action-text="Swipe to confirm" 
    on-confirm="onConfirm()">
</swipe-action>
```

## API

### Attributes

- `action-text` (optional): Text to display on the slider
- `on-confirm` (required): Callback function to execute on confirmation
- `disabled` or `ng-disabled` (optional): Disable status for the swipe action component

### Example

```html
<swipe-action 
    action-text="Swipe to delete" 
    on-confirm="deleteItem()"
    ng-disabled="swipeIsDisabled">
</swipe-action>
```

## Styling

The directive comes with built-in styles that can be customized using CSS classes:

- `.swipe-action-container` - Main container
- `.swipe-action-handle` - Draggable handle
- `.swipe-action-progress` - Progress bar
- `.swipe-action-text` - Text element

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT
