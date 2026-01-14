# Container-Presentational Pattern: DO's and DON'Ts

## Pattern Overview

**DO** separate your components into two distinct types:
- **Containers (Smart)**: Handle data, state, and logic
- **Presentational (Dumb)**: Handle UI rendering only

**DON'T** mix data fetching with UI rendering in the same component

---

## Component Responsibilities

### Container Components

#### ✅ DO:

```javascript
class MyContainer {
  constructor(service, presenter) {
    // DO inject dependencies
    this.service = service;
    this.presenter = presenter;
    
    // DO manage state
    this.state = { ... };
  }

  async initialize() {
    // DO handle data fetching
    const data = await this.service.fetch();
    
    // DO contain business logic
    const processed = this.processData(data);
    
    // DO manage state updates
    this.setState({ ... });
  }

  handleUserAction() {
    // DO handle events and business logic
    // ...
  }

  render() {
    // DO determine what to render
    if (this.state.loading) return this.presenter.renderLoading();
    if (this.state.error) return this.presenter.renderError(...);
    
    // DO pass data to presentational component
    return this.presenter.render(this.state.data);
  }
}
```

#### ❌ DON'T:

```javascript
class MyContainer {
  render() {
    // DON'T include HTML/UI markup
    return `<div>...</div>`;
    
    // DON'T style elements directly
    element.style.color = '...';
  }
}
```

---

### Presentational Components

#### ✅ DO:

```javascript
class MyPresenter {
  render(data, handlers) {
    // DO receive all data as parameters
    // DO focus purely on UI structure
    return `
      <div>
        ${data.map(item => `...`).join('')}
      </div>
    `;
  }

  renderLoading() {
    // DO provide different UI states
    return `<div class="loading">...</div>`;
  }

  renderError(message) {
    // DO keep it presentational only
    return `<div class="error">${message}</div>`;
  }

  renderEmpty() {
    // DO handle empty states
    return `...`;
  }
}
```

#### ❌ DON'T:

```javascript
class MyPresenter {
  render(id) {
    // DON'T fetch data
    const data = await fetch(`/api/items/${id}`);
    
    // DON'T access global state
    const config = window.appState.config;
    
    // DON'T contain business logic
    const processed = data.filter(...).map(...);
    
    // DON'T call services
    const result = myService.process(data);
    
    return `...`;
  }
}
```

---

## Data Flow

### ✅ DO: Unidirectional Data Flow

```javascript
// DO pass data down
class Container {
  render() {
    return this.presenter.render({
      data: this.state.data,
      config: this.config,
      onAction: this.handleAction.bind(this)
    });
  }
}

// DO receive everything as parameters
class Presenter {
  render({ data, config, onAction }) {
    // ...
  }
}
```

### ❌ DON'T: Access External State

```javascript
class Presenter {
  render(data) {
    // DON'T access container directly
    const state = this.container.state;
    
    // DON'T access global state
    const user = window.currentUser;
    
    // DON'T import and use services
    const extra = someService.getData();
  }
}
```

---

## State Management

### ✅ DO: Container Owns State

```javascript
class Container {
  constructor() {
    // DO initialize state
    this.state = {
      data: [],
      loading: false,
      error: null
    };
  }

  setState(updates) {
    // DO update state immutably
    this.state = { ...this.state, ...updates };
    
    // DO trigger re-render
    this.render();
  }

  async loadData() {
    // DO set loading state
    this.setState({ loading: true, error: null });
    
    try {
      // DO fetch and update
      const data = await this.service.fetch();
      this.setState({ data, loading: false });
    } catch (error) {
      // DO handle errors
      this.setState({ error: error.message, loading: false });
    }
  }
}
```

### ❌ DON'T: Presenter Manages State

```javascript
class Presenter {
  constructor() {
    // DON'T initialize state in presenter
    this.state = { ... };
  }

  render(data) {
    // DON'T update state
    this.state.data = data;
    
    // DON'T manage loading states
    this.isLoading = true;
  }
}
```

---

## Dependency Injection

### ✅ DO: Inject Dependencies

```javascript
// DO inject via constructor
class Container {
  constructor(service, presenter, stateManager) {
    this.service = service;
    this.presenter = presenter;
    this.stateManager = stateManager;
  }
}

// DO instantiate with dependencies
const container = new Container(
  new DataService(),
  new UIPresenter(),
  new StateManager()
);
```

### ❌ DON'T: Hard-Code Dependencies

```javascript
// DON'T import and instantiate inside
import { dataService } from './services/...';
import { uiPresenter } from './presenters/...';

class Container {
  constructor() {
    // DON'T hard-code dependencies
    this.service = dataService;
    this.presenter = uiPresenter;
    
    // DON'T create instances inside
    this.service = new DataService();
  }
}
```

---

## Event Handling

### ✅ DO: Container Handles Logic

```javascript
class Container {
  handleClick(itemId) {
    // DO contain business logic
    const item = this.state.items.find(i => i.id === itemId);
    
    // DO validate
    if (!this.isValid(item)) return;
    
    // DO update state
    this.setState({ selectedItem: item });
    
    // DO trigger side effects
    this.service.logAction('click', itemId);
  }

  render() {
    // DO pass handler to presenter
    return this.presenter.render({
      items: this.state.items,
      onClick: this.handleClick.bind(this)
    });
  }
}

class Presenter {
  render({ items, onClick }) {
    // DO attach events that call handlers
    return items.map(item => `
      <div onclick="handleItemClick(${item.id})">...</div>
    `);
  }
}
```

### ❌ DON'T: Presenter Contains Logic

```javascript
class Presenter {
  render(items) {
    return items.map(item => `
      <div onclick="
        // DON'T put business logic in markup
        if (item.active && item.count > 5) {
          processItem(item);
          updateDatabase(item);
        }
      ">...</div>
    `);
  }
}
```

---

## Testing

### ✅ DO: Test Separately

```javascript
// DO test presentational component in isolation
describe('Presenter', () => {
  it('should render items', () => {
    const presenter = new ItemPresenter();
    const mockData = [{ id: 1, name: 'Test' }];
    
    const result = presenter.render(mockData);
    
    // Assert on rendered output
    expect(result).toContain('Test');
  });
});

// DO test container with mocks
describe('Container', () => {
  it('should load and display data', async () => {
    const mockService = {
      fetch: () => Promise.resolve([...])
    };
    const mockPresenter = {
      render: (data) => '...'
    };
    
    const container = new Container(mockService, mockPresenter);
    await container.initialize();
    
    // Assert on state and interactions
    expect(container.state.data).toEqual([...]);
  });
});
```

### ❌ DON'T: Test Together

```javascript
// DON'T test container and presenter as one unit
describe('Component', () => {
  it('should work', async () => {
    // DON'T mix concerns in tests
    const component = new Component();
    await component.loadData();
    const html = component.render();
    
    // Hard to isolate what's being tested
    expect(html).toContain('...');
  });
});
```

---

## Props/Parameters

### ✅ DO: Pass Everything Explicitly

```javascript
class Presenter {
  render(props) {
    // DO destructure all needed data
    const { items, config, handlers, metadata } = props;
    
    // DO use only what's passed in
    return `...`;
  }
}

// DO pass complete data object
container.presenter.render({
  items: this.state.items,
  config: this.config,
  handlers: {
    onClick: this.handleClick.bind(this),
    onDelete: this.handleDelete.bind(this)
  },
  metadata: { ... }
});
```

### ❌ DON'T: Access External Data

```javascript
class Presenter {
  render(items) {
    // DON'T access container properties
    const config = this.container.config;
    
    // DON'T read from global scope
    const theme = window.theme;
    
    // DON'T import external state
    const user = appState.currentUser;
    
    return `...`;
  }
}
```

---

## Service Layer Integration

### ✅ DO: Container Uses Services

```javascript
class Container {
  constructor(userService, analyticsService) {
    // DO inject services
    this.userService = userService;
    this.analyticsService = analyticsService;
  }

  async loadUser(userId) {
    // DO call service methods
    const user = await this.userService.getById(userId);
    
    // DO handle service responses
    this.setState({ user });
    
    // DO coordinate multiple services
    await this.analyticsService.track('user_loaded', userId);
  }
}
```

### ❌ DON'T: Presenter Uses Services

```javascript
class Presenter {
  async render(userId) {
    // DON'T call services
    const user = await userService.getById(userId);
    
    // DON'T perform data operations
    const processed = await dataService.process(user);
    
    return `<div>${processed.name}</div>`;
  }
}
```

---

## Error Handling

### ✅ DO: Container Handles Errors

```javascript
class Container {
  async loadData() {
    this.setState({ loading: true, error: null });

    try {
      // DO wrap in try-catch
      const data = await this.service.fetch();
      this.setState({ data, loading: false });
    } catch (error) {
      // DO set error state
      this.setState({ 
        error: error.message, 
        loading: false 
      });
      
      // DO log errors
      this.logger.error('Failed to load data', error);
    }
  }

  render() {
    // DO check error state
    if (this.state.error) {
      return this.presenter.renderError(this.state.error);
    }
    // ...
  }
}
```

### ❌ DON'T: Ignore Error States

```javascript
class Container {
  async loadData() {
    // DON'T ignore errors
    const data = await this.service.fetch();
    this.setState({ data });
  }

  render() {
    // DON'T skip error rendering
    return this.presenter.render(this.state.data);
  }
}
```

---

## Loading States

### ✅ DO: Handle All States

```javascript
class Container {
  render() {
    // DO handle loading
    if (this.state.loading) {
      return this.presenter.renderLoading();
    }

    // DO handle errors
    if (this.state.error) {
      return this.presenter.renderError(this.state.error);
    }

    // DO handle empty
    if (this.state.data.length === 0) {
      return this.presenter.renderEmpty();
    }

    // DO render success state
    return this.presenter.render(this.state.data);
  }
}

class Presenter {
  renderLoading() {
    // DO provide loading UI
    return `<div class="loading">...</div>`;
  }

  renderError(message) {
    // DO provide error UI
    return `<div class="error">${message}</div>`;
  }

  renderEmpty() {
    // DO provide empty state UI
    return `<div class="empty">...</div>`;
  }
}
```

### ❌ DON'T: Only Handle Success

```javascript
class Container {
  render() {
    // DON'T only handle happy path
    return this.presenter.render(this.state.data);
  }
}
```

---

## Lifecycle Management

### ✅ DO: Clean Up Resources

```javascript
class Container {
  constructor() {
    this.subscriptions = [];
    this.timers = [];
  }

  initialize() {
    // DO track subscriptions
    const unsubscribe = eventBus.on('event', this.handler);
    this.subscriptions.push(unsubscribe);

    // DO track timers
    const timer = setInterval(() => { ... }, 1000);
    this.timers.push(timer);
  }

  destroy() {
    // DO clean up subscriptions
    this.subscriptions.forEach(unsub => unsub());
    this.subscriptions = [];

    // DO clear timers
    this.timers.forEach(timer => clearInterval(timer));
    this.timers = [];

    // DO cancel pending requests
    this.pendingRequests.forEach(req => req.cancel());
  }
}
```

### ❌ DON'T: Leave Resources Dangling

```javascript
class Container {
  initialize() {
    // DON'T forget to track
    eventBus.on('event', this.handler);
    setInterval(() => { ... }, 1000);
    
    // DON'T forget cleanup
  }
}
```

---

## Reusability

### ✅ DO: Make Presenters Reusable

```javascript
// DO create generic presentational components
class ListPresenter {
  render({ items, itemRenderer, emptyMessage }) {
    if (items.length === 0) {
      return `<div>${emptyMessage}</div>`;
    }

    return `
      <ul>
        ${items.map(item => itemRenderer(item)).join('')}
      </ul>
    `;
  }
}

// DO reuse across different containers
class UserListContainer {
  render() {
    return this.presenter.render({
      items: this.state.users,
      itemRenderer: (user) => `<li>${user.name}</li>`,
      emptyMessage: 'No users found'
    });
  }
}

class ProductListContainer {
  render() {
    return this.presenter.render({
      items: this.state.products,
      itemRenderer: (product) => `<li>${product.title}</li>`,
      emptyMessage: 'No products available'
    });
  }
}
```

### ❌ DON'T: Couple Presenters to Containers

```javascript
// DON'T create tightly coupled presenters
class UserListPresenter {
  render() {
    // DON'T access container state directly
    const users = this.container.state.users;
    
    // DON'T hard-code business logic
    const activeUsers = users.filter(u => u.active);
    
    return `...`;
  }
}
```

---

## When to Use This Pattern

### ✅ DO Use When:

```javascript
// DO use for complex applications
if (hasComplexState || multipleDataSources || largeTeam) {
  useContainerPresenterPattern();
}

// DO use when reusability matters
if (componentWillBeReusedAcrossProjects) {
  separatePresentationFromLogic();
}

// DO use when testing is critical
if (needIndependentTesting) {
  splitIntoContainerAndPresenter();
}
```

### ❌ DON'T Use When:

```javascript
// DON'T over-engineer simple components
if (simpleOneTimeComponent && rapidPrototyping) {
  keepItSimple(); // Single component is fine
}

// DON'T use for tiny applications
if (wholAppIsThreeComponents) {
  separationMightBeOverkill();
}
```

---

## Common Patterns

### ✅ DO: Use Consistent Patterns

```javascript
// DO follow naming conventions
class ItemListContainer { ... }
class ItemListPresenter { ... }

// DO organize by feature
/features
  /users
    UserListContainer.js
    UserListPresenter.js
    UserService.js

// DO maintain consistent structure
class Container {
  constructor(service, presenter) { ... }
  async initialize() { ... }
  setState(updates) { ... }
  render() { ... }
  destroy() { ... }
}
```

### ❌ DON'T: Mix Patterns Inconsistently

```javascript
// DON'T use inconsistent naming
class ItemManager { ... }      // Container
class UserPresenter { ... }    // Presenter  
class ProductView { ... }      // Which is it?

// DON'T organize randomly
/utils/ItemManager.js
/helpers/UserUI.js
/misc/ProductThing.js
```

---

## Summary

### Container Components DO's:
- ✅ Manage state and data
- ✅ Call services and APIs
- ✅ Contain business logic
- ✅ Handle events and side effects
- ✅ Inject dependencies
- ✅ Determine what to render

### Container Components DON'Ts:
- ❌ Contain HTML markup
- ❌ Style elements directly
- ❌ Be reused across projects
- ❌ Render without considering state

### Presentational Components DO's:
- ✅ Receive all data as parameters
- ✅ Focus purely on UI structure
- ✅ Provide multiple render methods
- ✅ Be framework agnostic
- ✅ Be highly reusable
- ✅ Remain pure and stateless

### Presentational Components DON'Ts:
- ❌ Fetch data or call services
- ❌ Access global state
- ❌ Contain business logic
- ❌ Manage application state
- ❌ Handle side effects
- ❌ Import service modules

**Remember:** The goal is separation of concerns—data and logic in containers, UI and presentation in presenters.