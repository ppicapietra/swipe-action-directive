# Swipe Action Directive Demo

This demo showcases the AngularJS Swipe Action Directive - a simple "swipe to confirm" component.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the watch server:**
   ```bash
   npm run watch
   ```

3. **Open your browser:**
   The demo will automatically open at `http://localhost:8080/demo/`

## Demo Features

- **Interactive Swipe Actions**: Drag the handle from left to right to confirm actions
- **Custom Action Text**: Set custom text for each swipe action
- **Multiple Examples**: See different use cases and configurations
- **Disabled State**: Test the disabled functionality
- **Responsive Design**: Works on both desktop and mobile devices
- **Visual Feedback**: Smooth animations and visual confirmations
- **Real-time Updates**: Watch mode rebuilds files automatically

## Demo Sections

### 1. Basic Usage
- Default swipe action with English text
- Shows basic implementation

### 2. Custom Action Text
- Swipe action with custom "Swipe to delete" text
- Demonstrates the `action-text` attribute

### 3. Multiple Actions
- Three different swipe actions: Save, Send, and Purchase
- Shows how to use multiple instances

### 4. Disabled State
- Disabled swipe action that cannot be activated
- Demonstrates the `disabled` attribute

### 5. Reset All
- Button to reset all confirmations and swipe states
- Useful for testing multiple times

## Usage Instructions

1. **Swipe to Confirm**: Click and drag the handle from left to right
2. **Release to Confirm**: Release when you reach the end to confirm the action
3. **Partial Swipe**: The handle will snap back if you don't drag far enough
4. **Locked State**: Once confirmed, the handle locks in place

## Directive Attributes

- `action-text` (optional): Custom text to display on the slider
- `on-confirm` (required): Callback function to execute on confirmation
- `disabled` (optional): Disable the swipe action

## Example Usage

```html
<!-- Basic usage -->
<swipe-action on-confirm="onConfirm()"></swipe-action>

<!-- With custom text -->
<swipe-action 
    action-text="Swipe to delete" 
    on-confirm="onDelete()">
</swipe-action>

<!-- Disabled state -->
<swipe-action 
    action-text="This is disabled" 
    disabled="true"
    on-confirm="onDisabled()">
</swipe-action>
```

## Integration

```html
<!-- Include CSS -->
<link rel="stylesheet" href="bower_components/swipe-action-directive/dist/swipe-action-directive.css">

<!-- Include JavaScript -->
<script src="bower_components/swipe-action-directive/dist/swipe-action-directive.js"></script>

<!-- Add module to your app -->
angular.module('myApp', ['ppicamodules']);
```

## Development

The watch mode (`npm run watch`) will:
- **Watch JavaScript changes** and rebuild minified version
- **Watch CSS changes** and rebuild minified version
- **Start HTTP server** and open demo in browser
- **Auto-reload** when files change

## Files Structure

```
demo/
├── index.html              # Main demo page
├── demo.css               # Demo-specific styling
├── demo.js                # AngularJS demo app
└── README.md              # This file
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

- **Template not found**: Make sure the template path matches the directive configuration
- **AngularJS not loading**: Check that the AngularJS CDN is accessible
- **Directive not working**: Ensure the ppicamodules module is properly loaded
- **Styling issues**: Check that the CSS files are loaded correctly
- **Watch mode not working**: Make sure all dependencies are installed with `npm install`
