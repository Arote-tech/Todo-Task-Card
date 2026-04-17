"# Todo Task Card

A comprehensive, responsive Todo/Task management application with advanced features for organizing and tracking tasks with priorities, due dates, and status management.

## Features

### Core Functionality
- **Task Management**: Create, edit, delete, and mark tasks as complete
- **Priority System**: Three priority levels (Personal, Urgent, Work) with visual indicators
- **Status Tracking**: Three-state status system (Pending → In Progress → Done)
- **Category Filtering**: Filter tasks by All, Work, Personal, or Urgent categories
- **Due Date Management**: Set start and due dates with automatic time remaining calculations
- **Persistent Storage**: All data saved to localStorage for persistence across sessions

### Advanced Features
- **Real-time Time Updates**: Time remaining updates automatically every 45 seconds
- **Overdue Detection**: Visual indicators and detailed overdue messaging
- **Collapsible Descriptions**: Long task descriptions can be expanded/collapsed
- **Inline Editing**: Edit tasks directly in the interface with category selection
- **Checkbox-Status Sync**: Checkbox and status button stay synchronized
- **Keyboard Accessibility**: Full keyboard navigation support with Enter/Space activation

### User Experience
- **Responsive Design**: Optimized layouts for mobile (<768px), tablet (768px-1023px), and desktop (1024px+)
- **Visual Feedback**: Color-coded priorities, status indicators, and overdue warnings
- **Accessibility**: Screen reader support with aria-live regions and proper labeling
- **Intuitive Interface**: Clean, modern design with Font Awesome icons

## Technologies Used

- **Frontend**: Vanilla JavaScript (ES6+)
- **Styling**: CSS3 with Flexbox and Grid layouts
- **Icons**: Font Awesome 6.4.0
- **Storage**: Browser localStorage API
- **Accessibility**: ARIA attributes and semantic HTML

## File Structure

```
Todo-Task Card/
├── index.html          # Main HTML structure
├── script.js           # Application logic and functionality
├── style.css           # Styling and responsive design
└── README.md           # This file
```

## Installation & Usage

1. Clone or download the repository
2. Open `index.html` in a modern web browser
3. Start adding tasks using the input form at the top
4. Use priority selectors to categorize tasks
5. Filter tasks using the category buttons
6. Edit tasks by clicking the edit icon
7. Mark tasks complete using checkboxes or status buttons

## Key Design Decisions

### Priority Mapping
- **Personal** (Low Priority): Red star indicator
- **Urgent** (Medium Priority): Orange star indicator  
- **Work** (High Priority): Yellow star indicator

### Status Flow
- **Pending**: Blue status button
- **In Progress**: Orange status button
- **Done**: Green status button + checked checkbox

### Responsive Breakpoints
- **Mobile** (<768px): Stacked layouts, vertical priority selectors
- **Tablet** (768px-1023px): Adjusted grid layouts
- **Desktop** (1024px+): Full horizontal layouts

### Time Calculations
- Updates every 45 seconds automatically
- Shows "Due in X days/hours/minutes" or "Overdue by X days/hours/minutes"
- Completed tasks show static "Completed" status

## Development History

### Initial Implementation
- Basic HTML structure with input fields
- JavaScript for CRUD operations
- CSS styling with basic layouts

### Priority System Evolution
- Started with Low/Medium/High labels
- Evolved to category-based labels (Personal/Urgent/Work)
- Implemented automatic tag assignment based on priority selection

### Status Management
- Added interactive status buttons
- Synchronized with checkbox functionality
- Implemented three-state cycling

### Time & Date Features
- Added due date calculations
- Implemented auto-updating time remaining
- Added overdue visual indicators

### Accessibility & UX Improvements
- Added keyboard navigation
- Implemented aria-live for screen readers
- Added collapsible descriptions
- Responsive design for all devices

### Edit Mode Development
- Inline editing with dynamic form generation
- Category selection via radio buttons
- Save/cancel functionality with validation

## Browser Support

- Modern browsers with ES6+ support
- localStorage enabled
- CSS Grid and Flexbox support
- Recommended: Chrome 70+, Firefox 65+, Safari 12+, Edge 79+

## Contributing

This project demonstrates modern web development practices including:
- Semantic HTML
- Progressive enhancement
- Accessibility-first design
- Responsive web design
- Vanilla JavaScript patterns

## License

This project is for educational and demonstration purposes. Feel free to use and modify as needed." 
