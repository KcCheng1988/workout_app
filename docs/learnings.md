# Learnings

A running log of concepts explained during the build. Updated as we go.

---

## JavaScript & Node.js

**JavaScript** is a programming language originally designed to run inside web browsers (Chrome, Safari, etc.) to make web pages interactive.

**Node.js** is a program that lets JavaScript run on your computer directly — outside the browser. This unlocks JavaScript as a general-purpose language for building tools, servers, and apps. Almost all modern JavaScript development tools (including Expo) are powered by Node.js under the hood.

---

## npm (Node Package Manager)

npm comes bundled with Node.js. It is a tool that lets you download and use code libraries written by other developers — so you don't have to build everything from scratch.

When you run a command like `npm install`, it downloads the libraries your project needs and stores them in a folder called `node_modules`.

---

## React & React Native

**React** is a JavaScript library (made by Meta/Facebook) for building user interfaces. Instead of writing raw HTML/CSS, you build reusable "components" — self-contained pieces of UI like a button, a card, or a form.

**React Native** takes React and makes it work on mobile devices. Instead of rendering to a browser, it renders to native iOS and Android UI components. One codebase → runs on both platforms.

---

## Expo

**Expo** is a layer on top of React Native that removes most of the painful setup. Without Expo, you'd need to install Xcode (Mac-only) and Android Studio and configure them yourself before writing a single line of app code. Expo handles all of that for you.

Expo also provides a library of pre-built tools for common mobile features: camera, notifications, file storage, SQLite, etc.

---

## Expo Go

**Expo Go** is an app you install on your phone (App Store / Play Store). During development, your computer runs a local server and Expo Go connects to it over Wi-Fi. Every time you save a file, the app on your phone refreshes automatically. This is how you test your app on a real device without publishing it anywhere.

---

## TypeScript

**TypeScript** is JavaScript with types added on top. It is not a different language — it is an upgrade to JavaScript.

**The problem with plain JavaScript:** it has no guardrails. You can accidentally put a word where a number should go and the app won't warn you until it crashes at runtime (while you're actually using it).

**What types do:** A type tells the program what kind of data a variable holds. TypeScript checks these at the moment you write the code — not when it runs.

```typescript
let weight: number = 80            // weight must always be a number
let exerciseName: string = "Bench Press"  // this must always be text
```

If you make a mistake:
```typescript
let weight: number = "heavy"  // TypeScript flags this immediately — red underline in editor
```

**TypeScript compiles to JavaScript.** Before your app runs, TypeScript is automatically converted to plain JavaScript. Your phone never sees TypeScript — it always runs JavaScript. TypeScript is purely a developer tool.

**Analogy:** JavaScript is driving without a dashboard. TypeScript is the same car with warning lights. Same engine, better visibility.

**Why use it as a beginner:** It catches mistakes early while you're still learning, makes code easier to read (you can always see what type of data is expected), and is the industry standard for serious React Native projects.

---

## SQLite

**SQLite** is a lightweight database that lives entirely in a single file on your device. There is no server — the database is just a file your app reads and writes directly. It is the standard choice for storing structured data locally on a mobile device. Expo has a built-in SQLite library so no extra setup is needed.

---

## conda / (base) prompt

If your terminal prompt starts with `(base)`, it means you have **Anaconda** installed — a Python environment manager used in data science. It does not affect Node.js or Expo and you can ignore it during app development.

---

## Expo SDK and Expo Go Version Matching

The **Expo SDK** (the version in your project) and the **Expo Go app** (on your phone) must match. If they don't, Expo Go will refuse to load your project.

The Expo Go app on the App Store / Play Store is updated independently of the SDK — new SDK versions are released first, and the app store version catches up later (sometimes weeks). This means the **latest SDK is not always supported by Expo Go yet**.

As of May 2026, **SDK 54 is the version supported by the Expo Go app**. SDK 55 (the latest) does not work with Expo Go yet.

**Practical rule:** when creating a new project, always check which SDK your installed Expo Go supports. If unsure, pick one version below the latest during `create-expo-app` setup.

---

## Metro Bundler

**Metro** is the local development server that runs on your computer when you execute `npx expo start`. It does two things:

1. **Compiles** your TypeScript code into plain JavaScript that the phone can understand
2. **Serves** that code to Expo Go over your Wi-Fi network

Think of it as a translator and delivery service running in the background. Every time you save a file, Metro recompiles just the changed parts and pushes the update to your phone instantly.

---

## Fast Refresh (Live Reload)

When Metro detects a saved file change, it automatically updates the app on your phone within 1–2 seconds — without you restarting anything. This is called **Fast Refresh**. It preserves the app's current state where possible (e.g. which screen you're on), so you can edit and see results without losing your place.

This is one of the biggest productivity features of the Expo development workflow.

---

## JSX and the `.tsx` Extension

**JSX** is a syntax extension that lets you write what looks like HTML tags directly inside your JavaScript/TypeScript code. It describes what the screen should look like.

```tsx
<Text>Hello World!</Text>
<View style={{ padding: 20 }}>
  <Text>I am a box with padding</Text>
</View>
```

This looks like HTML but it isn't — it compiles into JavaScript function calls behind the scenes. React Native reads it and renders the appropriate native UI components on iOS or Android.

- `.ts` — TypeScript file (logic only, no screen elements)
- `.tsx` — TypeScript file that contains JSX (used for any file that renders UI)

---

## App.tsx — The Entry Point

`App.tsx` is the first file that runs when your app loads. Everything visible on screen starts from here. As the app grows, `App.tsx` will mostly become a navigation container that routes to other screens — but for now it holds the entire app.

---

## Project File Structure (Expo / React Native)

When you create an Expo project, these are the files generated and what each one does:

### Files you actively write

**`App.tsx`** — the entry point of the app. The first screen the user sees comes from here. As the app grows, this file will shrink to mostly just handling navigation between screens.

### Infrastructure files (rarely edited directly)

**`index.ts`** — the true starting point. Before `App.tsx` can run, something must tell React Native "here is the root component, use this." That's all `index.ts` does. You'll likely never need to touch it.

**`app.json`** — configuration for the app itself, not the code. Sets things like the app name, icon, splash screen, and screen orientation. When publishing to the App Store or Play Store, Expo reads this file to know how to package your app.

**`package.json`** — the project's identity card. Lists:
- Your app's name and version
- `dependencies` — libraries the app needs to run (Expo, React Native, etc.)
- `devDependencies` — tools only needed during development (TypeScript)
- `scripts` — shortcuts like `npm start`, which runs `expo start` under the hood

**`package-lock.json`** — auto-generated by npm. Records the exact version of every package installed, including packages that your packages depend on. Never edit this by hand — npm manages it. Its purpose: ensure anyone who downloads your project gets identical versions of everything.

**`tsconfig.json`** — TypeScript's configuration file. Tells the TypeScript compiler how strict to be. `"strict": true` enforces the highest level of type checking — good for catching mistakes early.

### Assets folder

**`assets/`** — images used by the app shell (not images inside your UI):
- `icon.png` — app icon shown on the phone's home screen
- `splash-icon.png` — shown on the loading screen when the app first opens
- `adaptive-icon.png` — Android-specific version of the icon
- `favicon.png` — used if the app is run in a web browser

### Files you ignore entirely

**`node_modules/`** — where npm downloads all libraries listed in `package.json`. Can contain hundreds of thousands of files. Never edit anything here. If it gets corrupted, delete the folder and run `npm install` to recreate it.

**`.expo/`** — Expo's internal cache (connected devices, build state). Auto-generated and auto-managed. Ignore it.

### Git

**`.gitignore`** — tells Git which files and folders to exclude from version tracking. `node_modules/` is listed here because it's massive and can always be recreated from `package.json` — no need to store it in history.

### AI assistant files

Expo automatically generates `CLAUDE.md` and `AGENTS.md` in the project folder. `AGENTS.md` instructs AI coding assistants to always read the versioned Expo documentation before writing code — because Expo changes significantly between SDK versions.

---

## Transitive Dependencies and Dependency Conflicts

**Transitive dependencies** are dependencies of your dependencies — packages that your packages need in order to work.

When you run `npm install some-package`, npm not only downloads `some-package` but also all the packages that `some-package` depends on, and all the packages those depend on, and so on. This tree can be very deep.

### Why conflicts happen

Each package specifies a version range it accepts for its dependencies (e.g. `react-native-screens >= 3.0.0`). When two packages need the same library but at incompatible version ranges, npm cannot satisfy both at once — this is a dependency conflict.

### How installation order affects resolution

When npm installs a package and one of its transitive dependencies is **not yet installed**, npm fetches the latest version that satisfies the requirement. That latest version might itself conflict with something else in your project.

When that transitive dependency is **already installed**, npm sees it is already present and uses it — as long as it satisfies the requirement. It never tries to upgrade it.

**Practical example from this project:**

`@react-navigation/bottom-tabs@6` requires `react-native-screens >= 3.0.0`.

- Installed `bottom-tabs` first → npm fetched `react-native-screens@4.25.0` (latest satisfying `>= 3.0.0`) → conflict with React Native 0.81
- Installed `react-native-screens@3` first → npm found v3 already present, used it → no conflict

### The lesson

When you are on a fixed Expo SDK version and hitting conflicts, pin your transitive dependencies to a compatible version before installing the packages that depend on them. Use `@major-version` (e.g. `@3`) to control which major version npm installs.

---

## npm install vs npx expo install

In Expo projects there are two ways to install packages:

**`npm install <package>`** — standard Node.js install. Grabs the latest version without knowing anything about your Expo SDK. Can pull in versions that are incompatible with your SDK.

**`npx expo install <package>`** — Expo's smarter wrapper. Looks up which version of the package is compatible with your current SDK before downloading. Use this for any package that interacts with native device features (camera, storage, sensors, etc.).

As of Expo SDK 54, `npx expo install` does not always resolve conflicts perfectly for third-party packages like React Navigation — so knowing how to pin versions manually (as above) is still a valuable skill.

---

## React Navigation Setup

React Navigation is the standard library for handling navigation between screens in React Native. It is not built into React Native — it must be installed separately.

### Required packages
| Package | Purpose |
|---|---|
| `@react-navigation/native` | Core navigation engine — manages screen history and state |
| `@react-navigation/bottom-tabs` | Bottom tab bar navigator |
| `react-native-screens` | Uses phone's native screen components for better performance |
| `react-native-safe-area-context` | Prevents content hiding behind notch or home bar |

### Correct install approach for Expo projects
Always let Expo install the native packages (`react-native-screens`, `react-native-safe-area-context`) so it picks versions compatible with your SDK. Then install React Navigation packages separately:

```bash
# Step 1 — let Expo resolve native package versions
npx expo install react-native-screens react-native-safe-area-context

# Step 2 — install React Navigation on top
npm install @react-navigation/native@6 @react-navigation/bottom-tabs@6
```

Doing it in the wrong order (npm install first) causes version conflicts because npm grabs the latest versions without knowing what your Expo SDK supports.

---

## NavigationContainer

`NavigationContainer` is a wrapper component from `@react-navigation/native` that must sit at the top level of your app. It keeps track of which screen you're on, navigation history, and handles the Back button. Every app using React Navigation must have exactly one `NavigationContainer`.

---

## Bottom Tab Navigator

The tab navigator creates the bottom tab bar and connects each tab to a screen. It works in two parts:

```tsx
const Tab = createBottomTabNavigator(); // creates the navigator object

// Used in JSX:
<Tab.Navigator>
  <Tab.Screen name="Today" component={TodayScreen} />
  <Tab.Screen name="Log" component={LogScreen} />
</Tab.Navigator>
```

- `Tab.Navigator` — the container for all tabs
- `Tab.Screen` — registers one tab: `name` sets the label, `component` sets which screen to show

### screenOptions
`screenOptions` applies settings to all screens at once:
```tsx
<Tab.Navigator screenOptions={{ headerShown: false }}>
```
`headerShown: false` hides the top header bar that React Navigation renders by default. In a tab-based app each screen manages its own title, so the navigator header is usually hidden.

---

## Project File Organisation

As the app grows, files are organised into folders by purpose:

```
mobile/
  screens/       ← one file per screen component
  App.tsx        ← navigation container and tab setup only
```

Each screen is its own component in its own file inside `screens/`. `App.tsx` shrinks to just wiring navigation together.

---

## Default Exports vs Named Exports

Every file can export values so other files can use them. There are two kinds:

**Default export** — one per file, imported without curly braces. The name you use when importing can be anything:
```tsx
// in the file:
export default function TodayScreen() { ... }

// importing it:
import TodayScreen from './screens/TodayScreen';   // ✓ correct name
import Anything from './screens/TodayScreen';      // ✓ also works — just a local alias
```

**Named export** — a file can have many, imported with curly braces using the exact name:
```tsx
// in the file:
export function ExampleScreen() { ... }

// importing it:
import { ExampleScreen } from './screens/TodayScreen';  // ✓ must use exact name
import ExampleScreen from './screens/TodayScreen';      // ✗ wrong — this gets the default export
```

**The rule to remember:**
```tsx
import Something from './file'        // always gets the default export
import { Something } from './file'    // gets the named export called Something
```

In React Native, screen components are typically default exports — one component per file.

---

## useState — Managing State in a Component

State is data that belongs to a component. When state changes, React automatically re-renders the component to show the updated value on screen.

```tsx
import { useState } from 'react';

const [count, setCount] = useState(0);
```

- `useState(0)` — creates a piece of state with initial value `0`
- Returns two things: the current value (`count`) and a function to update it (`setCount`)
- Calling `setCount(newValue)` updates the state and triggers a re-render

**The pattern is always:**
```tsx
const [value, setValue] = useState(initialValue);
```

**Example — a button that increments a counter:**
```tsx
import { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function ExampleScreen() {
  const [count, setCount] = useState(0);

  return (
    <View>
      <Text>Count: {count}</Text>
      <Button title="Add 1" onPress={() => setCount(count + 1)} />
    </View>
  );
}
```

- `{count}` inside JSX — curly braces render a JavaScript value on screen
- `onPress` — runs a function when the button is tapped
- Every time `setCount` is called, the component re-renders with the new value

---

## TouchableOpacity — Custom Styled Buttons

React Native's built-in `Button` component renders as plain text on iOS with no visible border or background. Real apps use `TouchableOpacity` instead — a wrapper you fully style yourself that briefly dims when pressed, giving tactile feedback.

```tsx
<TouchableOpacity style={styles.button} onPress={() => doSomething()}>
  <Text style={styles.buttonText}>Press Me</Text>
</TouchableOpacity>
```

The dimming effect is the "opacity" part — it briefly reduces the component's transparency when your finger is down, signalling the press is registered.

---

## TextInput — Text Fields

`TextInput` is React Native's component for typed input. It follows a controlled pattern — state owns the value, the component just displays it:

```tsx
<TextInput
  value={exerciseName}
  onChangeText={(text) => setExerciseName(text)}
  placeholder="e.g. Bench Press"
  keyboardType="numeric"
/>
```

- `value` — the current content, always driven by state
- `onChangeText` — fires on every keystroke, passing the new string
- `placeholder` — greyed-out hint text shown when the field is empty
- `keyboardType="numeric"` — shows the number keyboard instead of the full keyboard

Without a fixed `width`, TextInput sizes itself to fit its content and will grow/shrink as you type. Always set a `width` (e.g. `width: '100%'`) to keep it stable.

---

## Layout — Centering and Flex

Centering in React Native is always relative to the parent container. The pattern:

```tsx
// Parent fills space and centres its children
container: {
  flex: 1,
  alignItems: 'center',     // centre horizontally
  justifyContent: 'center', // centre vertically
}
```

`flex: 1` makes a component expand to fill all available space in its parent. This is what allows a child container to stretch to full height and then centre its own children within that space.

For forms, use top-aligned layout with `gap` to space fields evenly:
```tsx
form: {
  width: '100%',
  gap: 12,  // adds space between each direct child automatically
}
```

---

## Labeled Input Fields

The standard pattern for a form field with a label:

```tsx
<View style={styles.inputGroup}>
  <Text style={styles.label}>Exercise Name</Text>
  <TextInput style={styles.inputText} ... />
</View>
```

```tsx
inputGroup: { gap: 4 },
label: { fontSize: 14, fontWeight: '600', color: '#333' },
```

Wrapping each field in its own `View` keeps the label and input together as a unit, and `gap: 4` gives a small space between label and field.

---

## fontWeight

Controls the thickness of text strokes. Values run from `'100'` (ultra-thin) to `'900'` (ultra-black):

```
'100' — Thin
'300' — Light
'400' — Normal (default)
'600' — Semi-bold   ← good for labels
'700' — Bold        ← same as 'bold'
'900' — Black
```

`'600'` is the go-to for form labels — slightly heavier than body text to signal hierarchy, without being as heavy as a heading.

---

## Colours in React Native

React Native accepts three colour formats:

```tsx
color: '#333'             // hex — most common in real apps
color: 'red'              // named — fine for quick tests, avoid in production
color: 'rgba(0,0,0,0.5)' // with transparency — useful for overlays
```

**Common conventions:**
| Use | Value | Reason |
|---|---|---|
| Body / label text | `#333` | Softer than pure black on screens |
| Subdued text | `#999` | Placeholders, secondary info |
| Borders | `#ccc` | Light, unobtrusive |
| Light backgrounds | `#f5f5f5` | Off-white, easier on eyes |
| Primary action | your choice | Blue (`#2f80ed`) is common for interactive elements |

As the app grows, define colours as constants in one file and import them — avoids repeating hex codes everywhere.

---

## JSX — Single Root Element Rule

In JSX, any `return` statement or ternary expression can only contain **one root element**. Multiple siblings must always be wrapped:

```tsx
// ✗ wrong — two root elements
return (
  <Text>Hello</Text>
  <Text>World</Text>
);

// ✓ correct — wrapped in View
return (
  <View>
    <Text>Hello</Text>
    <Text>World</Text>
  </View>
);
```

**Fragment** (`<>...</>`) is an invisible wrapper — use it when you don't want an extra `View` affecting layout:
```tsx
return (
  <>
    <Text>Hello</Text>
    <Text>World</Text>
  </>
);
```

---

## Conditional Rendering

Show different UI based on state using a ternary operator:

```tsx
{sessionActive ? (
  <View>...</View>   // shown when true
) : (
  <View>...</View>   // shown when false
)}
```

Read as: *"if sessionActive is true, show the first block, otherwise show the second."*

---

## Rules of Hooks

React Hooks (like `useState`) follow strict rules enforced by React:

1. **Only call Hooks inside a component function** — never outside a component, never in a regular function, never at the top level of a file
2. **Only call Hooks at the top level of the component** — never inside `if` statements, loops, or nested functions

```tsx
// ✗ wrong — useState called outside the component
const [sets, setSets] = useState([]);

export default function LogScreen() { ... }

// ✓ correct — useState called inside the component
export default function LogScreen() {
    const [sets, setSets] = useState([]);
    ...
}
```

**Why:** React tracks Hook calls by their order inside the component on every render. If a Hook is called outside a component, React has no component to attach the state to — it doesn't know who "owns" that piece of state.

---

## TypeScript Types

A `type` defines the shape of an object — what fields it has and what types those fields hold:

```tsx
type WorkoutSet = {
    exerciseName: string;
    reps: string;
    weight: string;
    feel: string;
};
```

You then use it to type your state:
```tsx
const [sets, setSets] = useState<WorkoutSet[]>([]);
```

`WorkoutSet[]` means "an array of WorkoutSet objects". The `<>` syntax is TypeScript generics — telling `useState` what type of data it holds so it can catch mistakes early.

Type definitions go **above** the component function, outside it.

---

## Arrays in State and the Spread Operator

State can hold arrays. To add an item to an array in state, never mutate the existing array directly — always create a new one:

```tsx
// ✗ wrong — mutates existing array, React won't detect the change
sets.push(newSet);
setSets(sets);

// ✓ correct — creates a brand new array
setSets([...sets, newSet]);
```

The `...` is the **spread operator**. `...sets` means "unpack all existing items here". So `[...sets, newSet]` creates a new array with everything from `sets` plus `newSet` at the end.

**Why not push:** React only re-renders when it receives a new value. Mutating an existing array doesn't create a new reference, so React sees "same array" and skips the re-render. The screen won't update.

---

## .map() — Rendering Lists

`.map()` transforms an array into a new array. In React, you use it to turn data into components:

```tsx
sets.map((set, index) => (
    <View key={index}>
        <Text>{set.exerciseName}</Text>
    </View>
))
```

- The first argument (`set`) is the current item
- The second argument (`index`) is its position in the array (0, 1, 2...)
- Always add `key` — a unique identifier React uses to track items across re-renders

**`key` rule:** must be unique within the list. Using `index` as a key is acceptable for static lists but not ideal for lists where items can be reordered or deleted. A database ID is the best key once data is persisted.

---

## ScrollView

`ScrollView` is a scrollable container. Use it when content may exceed the screen height:

```tsx
<ScrollView contentContainerStyle={styles.form}>
    {/* content that might overflow */}
</ScrollView>
```

- `contentContainerStyle` styles the inner content container (equivalent to `style` on a `View`)
- A regular `View` clips content at its boundary — content that goes beyond the screen is inaccessible
- `ScrollView` lets content extend beyond the screen and become scrollable

---

## == vs === (Equality)

Always use `===` (strict equality) in TypeScript/JavaScript:

```tsx
feel === 'easy'   // ✓ strict — checks value AND type
feel == 'easy'    // ✗ loose — does type coercion, can give surprising results
```

Examples of why `==` is dangerous:
```tsx
0 == ''    // true  ← surprising
0 == false // true  ← surprising
0 === ''   // false ← correct
0 === false // false ← correct
```

---

## addSet Pattern — Form Submission

A typical form submission function in React Native:

```tsx
function addSet() {
    // 1. Validate — return early if any field is empty
    if (!exerciseName || !reps || !weight || !feel) return;

    // 2. Add to state
    setSets([...sets, { exerciseName, reps, weight, feel }]);

    // 3. Reset fields for next entry (keep exercise name for convenience)
    setReps('');
    setWeight('');
    setFeel('');
}
```

`{ exerciseName, reps, weight, feel }` is JavaScript **shorthand** for `{ exerciseName: exerciseName, reps: reps, weight: weight, feel: feel }` — when the variable name matches the key name, you can write it once.

---

## .ts vs .tsx File Extensions

- **`.tsx`** — TypeScript file that contains JSX (the HTML-like tags: `<View>`, `<Text>`, etc.). Used for any file that renders UI.
- **`.ts`** — TypeScript file with pure logic only. No JSX. Used for utilities, database functions, types, helpers.

Rule of thumb: does the file render UI? Use `.tsx`. Pure logic? Use `.ts`.

---

## const vs let

- **`const`** — the variable can never be reassigned after being set. Use by default.
- **`let`** — the variable can be reassigned later. Only use when you know the value will change.

```tsx
const name = 'KC';    // will never change — const
let score = 0;        // will be updated — let
score = score + 1;    // ✓ allowed
name = 'Bob';         // ✗ error — cannot reassign const
```

A common use case for `let` is a module-level singleton that starts as `null` and gets assigned once:
```tsx
let database: SQLite.SQLiteDatabase | null = null; // starts null, assigned later
```

---

## Promises and async/await in Practice

An `async` function always returns a `Promise` — a wrapper that says "the result isn't ready yet, but it's coming."

`await` pauses execution inside an async function until the Promise resolves:

```tsx
async function getDb(): Promise<SQLite.SQLiteDatabase> {
    const db = await SQLite.openDatabaseAsync('workout.db'); // waits here
    return db; // then returns
}
```

`Promise<Type>` is the TypeScript return type for async functions — it declares what the Promise will eventually deliver:
```tsx
Promise<SQLite.SQLiteDatabase>  // resolves to a database connection
Promise<number>                 // resolves to a number (e.g. a new row's ID)
Promise<void>                   // resolves to nothing (function just completes)
```

You can often omit these return types and TypeScript will infer them, but writing them explicitly is good practice — it documents intent and catches mistakes early.

---

## try/catch — Error Handling

Async operations can fail (network issues, bad SQL, etc.). Without `try/catch`, errors in async functions disappear silently — the code stops but you see nothing.

```tsx
async function addSet() {
    try {
        await insertLog(...);
        console.log('Saved successfully');
    } catch (error) {
        console.error('Something went wrong:', error);
    }
}
```

- Code inside `try` runs normally
- If any line throws an error, execution jumps to `catch`
- `console.error` prints in red in the terminal — easier to spot than `console.log`

Always wrap database operations in `try/catch` so failures are visible and the app doesn't crash silently.

---

## SQL Basics

SQL (Structured Query Language) is the language used to interact with relational databases like SQLite.

**Creating a table:**
```sql
CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    notes TEXT,
    created_at TEXT
);
```
- `IF NOT EXISTS` — don't error if the table already exists
- `PRIMARY KEY AUTOINCREMENT` — auto-assigns a unique number to each row
- `NOT NULL` — the field cannot be empty
- `TEXT`, `INTEGER`, `REAL` — data types (text, whole number, decimal)

**Inserting a row:**
```sql
INSERT INTO sessions (date, created_at) VALUES (?, ?)
```

**Querying rows:**
```sql
SELECT id FROM exercises WHERE name = ?   -- find one row matching a condition
SELECT * FROM logs WHERE session_id = ?   -- find all rows matching a condition
```

---

## Prepared Statements and SQL Injection

Never put values directly inside SQL strings:
```tsx
// ✗ dangerous — SQL injection risk
db.runAsync(`INSERT INTO exercises (name) VALUES ('${name}')`);

// ✓ safe — use ? placeholders
db.runAsync('INSERT INTO exercises (name) VALUES (?)', name);
```

The `?` placeholder approach is called a **prepared statement**. The database treats the value as data, not as SQL code. This prevents **SQL injection** — a common attack where a user types malicious SQL into an input field to manipulate your database.

---

## expo-sqlite API (SDK 54)

```tsx
import * as SQLite from 'expo-sqlite';

const db = await SQLite.openDatabaseAsync('workout.db');  // open/create database file

await db.execAsync(`CREATE TABLE IF NOT EXISTS ...`);     // run SQL, no return value
await db.runAsync('INSERT INTO ... VALUES (?, ?)', a, b); // write operation, returns metadata
const row = await db.getFirstAsync('SELECT * FROM ... WHERE id = ?', id);  // one row or null
const rows = await db.getAllAsync('SELECT * FROM ...');    // array of all matching rows
```

`runAsync` returns a result object with `lastInsertRowId` — the auto-assigned ID of the newly inserted row. Use this to reference the row later.

---

## Singleton Pattern — Database Connection

Opening a database connection is expensive. The singleton pattern ensures it's only done once:

```tsx
let database: SQLite.SQLiteDatabase | null = null;

export async function getDb() {
    if (!database) {                                      // only open if not already open
        database = await SQLite.openDatabaseAsync('workout.db');
        await createTables(database);
    }
    return database;                                      // return the existing connection
}
```

Every call to `getDb()` after the first one returns the already-open connection immediately. This is the standard pattern for managing database connections in any app.

---

## Separation of Concerns

Database logic belongs in database files, not in UI components. This makes code easier to read, test, and change.

```
database/
  db.ts        ← connection + table creation only
  queries.ts   ← all query functions (createSession, insertLog, etc.)

screens/
  LogScreen.tsx ← imports from queries.ts, no raw SQL here
```

A screen should call a function like `insertLog(...)` — it shouldn't know or care what SQL runs underneath.

---

## Importing Your Own Functions

`import` works the same whether you're importing from a library or your own file:

```tsx
import * as SQLite from 'expo-sqlite';              // from a library
import { insertLog } from '../database/queries';    // from your own file
```

`../database/queries` means: go up one folder (`..`), into `database`, then the `queries` file. The `.ts` extension is omitted — TypeScript resolves it automatically.

---

## Where SQLite Data Lives

The database file lives on the **device**, in the app's private storage — not in your project folder on your computer.

| What | Where |
|---|---|
| Your code | Project folder on your computer |
| `workout.db` | Device private storage (e.g. `/data/data/com.yourapp/databases/`) |

The data survives app close and phone restarts. It is only deleted if the app is uninstalled or the user manually clears app data.

---

## parseInt and parseFloat

`TextInput` always gives you a **string**, even if the user typed a number. SQL expects real number types. Convert before saving:

```tsx
parseInt('10')    // → 10   (whole number / integer)
parseFloat('60.5') // → 60.5 (decimal number)
```

---

## useEffect — Running Code at the Right Moment

`useEffect` runs code as a side effect at a specific moment in a component's life. The most common use is loading data when a screen first appears.

```tsx
useEffect(() => {
    loadSessions();
}, []);
```

The **dependency array** (second argument) controls when the effect runs:

| Dependency array | When it runs |
|---|---|
| `[]` | Once, when the component first mounts (appears on screen) |
| `[value]` | Every time `value` changes |
| omitted | Every single render — almost never what you want |

**`useEffect` cannot be async.** Its callback must return either nothing or a cleanup function. An `async` function returns a Promise, which React doesn't handle. The correct pattern is to call an async function inside a synchronous callback:

```tsx
// ✗ wrong
useEffect(async () => {
    await loadData();
}, []);

// ✓ correct — fire-and-forget
useEffect(() => {
    loadData(); // starts async work, doesn't wait
}, []);
```

This is safe as long as the async function handles its own errors with `try/catch`.

---

## FlatList — Efficient Scrollable Lists

`FlatList` renders long lists efficiently by only mounting items currently visible on screen (plus a small buffer). Items off-screen are unmounted. This is called **virtualisation**.

Compare to `ScrollView`: `ScrollView` renders all children at once regardless of visibility — fine for a small number of items, slow for hundreds of rows.

**Three required props:**

```tsx
<FlatList
    data={sessions}
    keyExtractor={(item) => item.id.toString()}
    renderItem={({ item }) => (
        <View>
            <Text>{item.date}</Text>
        </View>
    )}
/>
```

- `data` — the array to display
- `keyExtractor` — function returning a unique **string** key per item (use database ID)
- `renderItem` — function receiving `{ item }` and returning JSX for that row

**Useful optional props:**

```tsx
ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#eee' }} />}
ListEmptyComponent={<Text>No items yet</Text>}
onRefresh={loadData}
refreshing={false}
```

- `ItemSeparatorComponent` — rendered between each item (divider line)
- `ListEmptyComponent` — shown when `data` is empty
- `onRefresh` / `refreshing` — adds pull-to-refresh behaviour

**`keyExtractor` must return a string.** Database IDs are numbers — use `.toString()` to convert:
```tsx
keyExtractor={(item) => item.id.toString()}  // 3 → "3"
```

---

## SQL JOIN — Combining Two Tables

When one table stores a foreign key (an ID referencing another table), you use `JOIN` to combine them in a single query:

```sql
SELECT logs.*, exercises.name as exerciseName
FROM logs
JOIN exercises ON logs.exercise_id = exercises.id
WHERE logs.session_id = ?
```

Read as: *"for each row in logs, find the matching row in exercises where the IDs match, and include everything from both."*

`exercises.name as exerciseName` renames the column — without `as`, you'd get a column called `name` which is ambiguous if both tables had a `name` column.

`JOIN` avoids storing redundant data. Instead of storing the exercise name in every log row, you store the ID and look up the name when needed.

---

## && Short-Circuit Rendering

A shorter alternative to ternary when you only need a "show or show nothing" branch:

```tsx
// ternary — use when you need both yes and no branches
{condition ? <ViewA /> : <ViewB />}

// && — use when you only need a yes branch
{condition && <ViewA />}
```

`&&` evaluates left to right. If the left side is falsy, it returns the left side (which React ignores). If truthy, it returns and renders the right side.

**Important gotcha — avoid numbers on the left side:**
```tsx
{sessions.length && <FlatList />}    // ✗ renders "0" on screen when empty!
{sessions.length > 0 && <FlatList />} // ✓ always a boolean
```

`false` renders nothing. `0` renders the number 0 on screen. Always ensure the left side is a proper boolean.

---

## Accordion Pattern

Expand/collapse details on tap — controlled by a `selectedId` state:

```tsx
const [selectedSessionId, setSelectedSessionId] = useState<number | null>(null);

function handleSelect(id: number) {
    if (selectedSessionId === id) {
        setSelectedSessionId(null); // collapse if already selected
    } else {
        setSelectedSessionId(id);   // expand new selection
    }
}

// In JSX:
<TouchableOpacity onPress={() => handleSelect(item.id)}>
    <Text>{item.date}</Text>
    {selectedSessionId === item.id && (
        <View>{/* expanded content */}</View>
    )}
</TouchableOpacity>
```

Only one item is expanded at a time. Tapping the selected item collapses it. Tapping another item switches the selection.

---

## Merging Imports from the Same File

Always merge imports from the same file into one statement:

```tsx
// ✗ two imports from same file
import { getSessions, Session } from '../database/queries';
import { getLogsBySession, LogWithExercise } from '../database/queries';

// ✓ one import
import { getSessions, getLogsBySession, Session, LogWithExercise } from '../database/queries';
```

---

## Concepts to Come
- REST APIs and client-server architecture (Phase 2)
- Supabase — managed backend with database and auth (Phase 2)
- GCP VM and cloud deployment (Phase 3)
- Observability: logging, metrics, dashboards (Phase 4)
- Claude API and agentic patterns (Phase 5)
