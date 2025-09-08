# Client Admin Dashboard

A modern, responsive admin dashboard built with Next.js 15, React 18, TypeScript, and Tailwind CSS. This dashboard provides a comprehensive view of client administration with features for user management, document processing analytics, plan usage tracking, and more.

## 🚀 Features

- **Modern UI/UX**: Clean, professional design with smooth animations using Framer Motion
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile
- **Dashboard Analytics**: Interactive charts and metrics for document processing
- **User Management**: Complete user listing with search, filtering, and actions
- **Plan & Usage Tracking**: Real-time monitoring of subscription usage and limits
- **Invitation System**: Manage user invitations with status tracking
- **Module Management**: Visual representation of enabled system modules
- **Dark/Light Mode Ready**: Built with design tokens for easy theming

## 🛠 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) + Custom Components
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js**: Version 18.17 or later ([Download](https://nodejs.org/))
- **npm**: Usually comes with Node.js
- **Git**: For version control ([Download](https://git-scm.com/))

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd client-admin-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- Next.js and React
- Tailwind CSS and PostCSS
- Radix UI components
- Framer Motion for animations
- Recharts for data visualization
- TypeScript and related types

### 3. Environment Setup (Optional)

If you need environment variables, create a `.env.local` file in the root directory:

```bash
# .env.local
NEXT_PUBLIC_APP_NAME=Client Admin Dashboard
# Add other environment variables as needed
```

## 🚀 Running the Project

### Development Mode

Start the development server with hot reloading:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build

Build the application for production:

```bash
npm run build
```

### Production Server

Start the production server (after building):

```bash
npm run start
```

### Linting (Optional)

If ESLint is configured:

```bash
npm run lint
```

## 📁 Project Structure

```
client-admin-dashboard/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Main dashboard page
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Home page
│   ├── components/
│   │   └── ui/                   # Reusable UI components
│   └── lib/
│       └── utils.ts              # Utility functions
├── public/                       # Static assets
├── components.json               # Shadcn UI configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
└── package.json                 # Project dependencies
```

## 🎨 Key Components

### Dashboard Layout

The dashboard uses a responsive grid layout with:
- **Left Column (3/4 width)**: Main content including organization summary, statistics, document analytics, and user management
- **Right Sidebar (1/4 width)**: Plan & usage information, modules, and invitations

### Main Features

1. **Organization Summary**: Company information with plan details and quick stats
2. **Statistics Cards**: Key metrics like total users, documents processed, etc.
3. **Document Processing Chart**: Interactive analytics with multiple metrics and time ranges
4. **User Management Table**: Comprehensive user listing with actions and filtering
5. **Plan & Usage Tracker**: Real-time usage monitoring with visual progress bars
6. **Modules Display**: Visual representation of enabled system modules
7. **Invitations Panel**: Manage and track user invitations

## 🎯 Usage

### Accessing the Dashboard

1. Start the development server
2. Navigate to [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
3. The dashboard will load with sample data

### Interactive Features

- **Document Chart**: Switch between different metrics (docs, pages, error rate, p95)
- **Time Range Selection**: View data for 3M, 6M, or 12M periods
- **User Actions**: Use dropdown menus for user management actions
- **Search**: Use the search bar to filter users, tickets, or invites
- **Responsive Design**: Resize your browser to see mobile-friendly layout

## 🛠 Customization

### Styling

- **Colors**: Modify brand colors in `src/app/dashboard/page.tsx` (BRAND_BLUE, BRAND_NAVY)
- **Tailwind**: Update `tailwind.config.js` for global style changes
- **Components**: UI components are in `src/components/ui/`

### Data

The dashboard currently uses mock data defined in the dashboard page. To connect real data:

1. Replace the mock data arrays (`org`, `users`, `invitations`, etc.)
2. Implement API calls or data fetching functions
3. Update the data types as needed

### Adding Features

1. Create new components in `src/components/`
2. Add new pages in `src/app/`
3. Update types in TypeScript files
4. Follow the existing patterns for consistency

## 🐛 Troubleshooting

### Common Issues

**Port Already in Use:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# Or use a different port
npm run dev -- --port 3001
```

**Module Not Found Errors:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Build Errors:**
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

**TypeScript Errors:**
- Check `tsconfig.json` configuration
- Ensure all required types are imported
- Run `npm run build` to see detailed error messages

## 📝 Development Notes

### Code Quality

- TypeScript is enabled for type safety
- Components follow React best practices
- Responsive design patterns are implemented
- Accessibility considerations are included

### Performance

- Next.js App Router for optimal performance
- Image optimization enabled
- Component lazy loading where appropriate
- Efficient re-rendering with proper React patterns

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Test thoroughly
5. Commit your changes: `git commit -m 'Add feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## 📄 License

This project is private and proprietary. All rights reserved.

## 🔗 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

---

**Need Help?** If you encounter any issues or have questions, please check the troubleshooting section above or reach out to the development team.