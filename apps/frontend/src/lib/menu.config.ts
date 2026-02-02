import {
  SpaceDashboardOutlined,
  AddBoxOutlined,
  ViewListOutlined,
  WidgetsOutlined,
  ArticleOutlined,
  SettingsOutlined,
} from "@mui/icons-material";
import React from "react";

export interface MenuItem {
  label: string;
  icon?: React.ElementType;
  children?: MenuItem[];
  path?: string;
}

export const MENU_CONFIG: {
  ADMIN: MenuItem[];
  OFFICER: MenuItem[];
} = {
  ADMIN: [
    {
      label: "Dashboard",
      icon: SpaceDashboardOutlined,
      path: "/dashboard/admin",
    },
    {
      label: "Surveys",
      icon: WidgetsOutlined,
      children: [
        {
          label: "Create Survey",
          icon: AddBoxOutlined,
          path: "/dashboard/admin/survey/create",
        },
        {
          label: "Survey List",
          icon: ViewListOutlined,
          path: "/dashboard/admin/survey",
        },
      ],
    },
    {
      label: "Fields",
      icon: ArticleOutlined,
      children: [
        {
          label: "Add Field",
          icon: AddBoxOutlined,
          path: "/dashboard/admin/field/create",
        },
      ],
    },
  ],
  OFFICER: [
    {
      label: "Dashboard",
      icon: SpaceDashboardOutlined,
      path: "/dashboard/officer",
    },
  ],
};
