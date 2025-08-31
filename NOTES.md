# Supply Sight Dashboard - Development Notes

## About This Project

This was my first time using Apollo GraphQL. I spent quite a bit of time learning how it works, but once I got the hang of it, it became a powerful tool for managing data.

## Technology Used

- **GraphQL + Apollo**: For data fetching (new to me!)
- **React + TypeScript**: UI with type safety
- **Ant Design**: Pre-built components
- **Vite**: Fast development server

## How It Works

- Products have stock, demand, warehouse location, and auto-calculated status
- Status: Green (stock >150% of demand), Yellow (50-150%), Red (<50%)
- Search by name, SKU, or product ID
- Side panel for editing products

## Shortcuts I Took

- All data loads at once (won't scale well)
- No real-time updates
- Basic error handling
- No pagination
- Fake data instead of real database

## What I'd Fix With More Time

1. **Performance**: Add pagination, caching, real-time updates
2. **Data**: Better error handling, audit logs, backup system
3. **UX**: Keyboard shortcuts, undo button, export features
4. **Testing**: Unit tests, integration tests, error monitoring
5. **Security**: User login, permissions, secure API

## Apollo Learning Experience

Since this was my first Apollo project, I struggled with:
- Query structure and variables
- Understanding caching
- Difference between queries and mutations
- Handling loading and error states
- Updating cache after mutations

But by the end, I really appreciated how Apollo handles data compared to REST APIs.

## Key Lessons

- Apollo GraphQL is powerful but has a learning curve
- Ant Design saved tons of styling time
- TypeScript caught many bugs early
- Even simple dashboards benefit from real-time updates
