export interface MenuItem {
    label: string;
    href: string;
    isActive?: boolean;
  }
  
  export const mainMenuItems: MenuItem[] = [
    {
      label: "About Us",
      href: "/about",
    },
    {
      label: "Products", 
      href: "/products",
    },
    {
      label: "Inquiry Form",
      href: "/inquiry",
    },
  ];
  
  
  
  export function getMenuItemsWithActiveState(currentPath: string, items: MenuItem[]): MenuItem[] {
    return items.map(item => ({
      ...item,
      isActive: item.href === currentPath
    }));
  }