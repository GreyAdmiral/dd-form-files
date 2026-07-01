# dd-form-files

> Plugin for creating a custom field files.

## Install

#### CDN

```html
<script src="https://cdn.jsdelivr.net/npm/dd-form-files@1.0.0/dist/dd-form-files.min.js"></script>
```

or

```html
<script src="https://unpkg.com/dd-form-files@1.0.0/dist/dd-form-files.min.js"></script>
```

#### Import

Run the command in the console

```shell
npm i dd-form-files
```

Perform the import

```javascript
const formFiles = require('dd-form-files');
```

or

```javascript
import formFiles from 'dd-form-files';
```

## Options

Type: `object`

### input

Type: `HTMLInputElement | string`<br>
Default: `[data-drop-input]`<br>

The file selection field or selector for receiving it

### fieldSelector

Type: `string`<br>
Default: Parent element of the field from the input option

Selector of the element that will react to when dragging file(s) Drag & Drop

### dropClass

Type: `string`<br>
Default: `drop`

The class that will be added to the element from the fieldSelector option when dragging files

### action

Type: `Function`

A function that will be executed when the contents of the field from the input option change

## Usage

#### CDN

```html
<script src="https://cdn.jsdelivr.net/npm/dd-form-files@1.0.0/dist/dd-form-files.min.js"></script>

...

<script>
   var formFiles = new DDFormFiles();
</script>
```

or

```html
<script src="https://cdn.jsdelivr.net/npm/dd-form-files@1.0.0/dist/dd-form-files.min.js"></script>

...

<script>
   var formFiles = new DDFormFiles({ input: '#file-input-id' });
</script>
```

#### Import

```javascript
const DDFormFiles = require('dd-form-files');

const formFiles = new DDFormFiles();
```

or

```javascript
const DDFormFiles = require('dd-form-files');

const formFiles = new DDFormFiles({ input: '#file-input-id' });
```

## Note

To avoid specifying anything in the input option, add the data-drop-input attribute to the desired file selection field.

#### Example:

```html
<form action="#" data-placeholder-form>
   ...
   <label for="photo" tabindex="0">
      <input type="file" name="photo[]" id="photo" multiple data-drop-input />
      ...
   </label>
   ...
</form>
```
