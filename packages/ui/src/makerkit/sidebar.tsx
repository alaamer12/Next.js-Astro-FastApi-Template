// Basic sidebar config type for myproject
export interface SidebarConfig {
  style?: string;
  sidebarCollapsed?: boolean;
  sidebarCollapsedStyle?: string;
  routes: Array<{
    path?: string;
    label?: string;
    children?: Array<{
      path: string;
      label: string;
      end?: boolean | ((args_0: string, ...args: unknown[]) => boolean);
      Icon?: React.ReactNode;
      renderAction?: React.ReactNode;
    }>;
    collapsed?: boolean;
    collapsible?: boolean;
    divider?: boolean;
  }>;
}
