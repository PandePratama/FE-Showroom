# DataTable Component - Usage Guide

## Overview

`DataTable` adalah generic React component yang dapat digunakan untuk menampilkan data User, Role, Permission, atau jenis data lainnya dengan fitur:

- ✅ Search/Filter dynamic
- ✅ Dynamic columns dengan custom rendering
- ✅ Loading state
- ✅ Error handling
- ✅ Delete action dengan confirmation
- ✅ Edit action dengan link routing
- ✅ Responsive design
- ✅ Dark mode support

## File Locations

- **Core Component**: `src/components/tables/DataTable.tsx`
- **Generic Implementations**:
  - `src/components/tables/UserTableGeneric.tsx` (for Users)
  - `src/components/tables/RoleTableGeneric.tsx` (for Roles)
  - `src/components/tables/PermissionTableGeneric.tsx` (for Permissions)

## Props

### `data: T[]`
Array of data items to display. Each item must have an `id` property.

### `columns: ColumnConfig<T>[]`
Array of column configurations.

```typescript
interface ColumnConfig<T> {
  key: keyof T;           // The property key from data object
  label: string;          // Column header label
  width?: string;         // Optional column width (e.g., "150px")
  render?: (value, item) => React.ReactNode;  // Custom render function
  sortable?: boolean;     // Future: enable sorting
}
```

### `isLoading: boolean`
Loading state indicator.

### `error: string | null`
Error message if any, will show error banner.

### `onRefresh: () => void`
Called when refresh button is clicked.

### `onDelete: (id: number) => Promise<void>`
Called when delete button is clicked (after confirmation).

### `editHref: (id: number) => string`
Function to generate edit page URL.

### `searchableFields: (keyof T)[]`
Array of field names to search in.

### `addButtonText: string`
Text for the "Add" button.

### `addButtonHref: string`
URL for the "Add" button.

### `searchPlaceholder: string`
Placeholder text for search input.

### `emptyMessage: string`
Message when no data available.

### `loadingMessage: string`
Message shown while loading.

### Optional Props

```typescript
deleteConfirmMessage?: string;     // Confirm dialog text
deleteSuccessMessage?: string;     // Success alert after delete
deleteErrorMessage?: string;       // Error alert if delete fails
showActions?: boolean;             // Show/hide action buttons (default: true)
```

## Usage Examples

### 1. User Table

```typescript
"use client";

import { useUsers, UserData } from "@/hooks/useUsers";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function UserTableGeneric() {
    const { users, isLoading, error, fetchUsers, deleteUser } = useUsers();

    const columns: ColumnConfig<UserData>[] = [
        {
            key: "name",
            label: "Nama",
            width: "200px",
        },
        {
            key: "email",
            label: "Email",
            width: "250px",
        },
        {
            key: "is_active",
            label: "Status",
            width: "120px",
            render: (value: boolean) => (
                <Badge
                    color={value ? "success" : "danger"}
                    text={value ? "Active" : "Inactive"}
                />
            ),
        },
        {
            key: "created_at",
            label: "Dibuat",
            width: "150px",
            render: (value: string) => new Date(value).toLocaleDateString("id-ID"),
        },
    ];

    return (
        <DataTable<UserData>
            data={users}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchUsers(1, 10)}
            onDelete={deleteUser}
            editHref={(id) => `/user-management/user/${id}/edit`}
            searchableFields={["name", "email"]}
            addButtonText="Add User"
            addButtonHref="/user-management/user/create"
            searchPlaceholder="Cari user..."
            emptyMessage="Belum ada data user"
            loadingMessage="Loading users..."
        />
    );
}
```

### 2. Role Table

```typescript
"use client";

import { useRoles, RoleData } from "@/hooks/useRoles";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function RoleTableGeneric() {
    const { roles, isLoading, error, fetchRoles, deleteRole } = useRoles();

    const columns: ColumnConfig<RoleData>[] = [
        { key: "name", label: "Nama", width: "150px" },
        {
            key: "slug",
            label: "Slug",
            width: "150px",
            render: (value: string) => (
                <code className="bg-gray-100 dark:bg-white/[0.05] px-2 py-1 rounded text-xs">
                    {value}
                </code>
            ),
        },
        { key: "description", label: "Deskripsi", width: "250px" },
        {
            key: "permissions",
            label: "Permissions",
            width: "200px",
            render: (value: string[]) => (
                <div className="flex flex-wrap gap-2">
                    {value?.slice(0, 3).map((permission, idx) => (
                        <Badge key={idx} color="primary" text={permission} />
                    ))}
                </div>
            ),
        },
    ];

    return (
        <DataTable<RoleData>
            data={roles}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchRoles(1, 10)}
            onDelete={deleteRole}
            editHref={(id) => `/user-management/role/${id}/edit`}
            searchableFields={["name", "slug", "description"]}
            addButtonText="Add Role"
            addButtonHref="/user-management/role/create"
            searchPlaceholder="Cari role..."
            emptyMessage="Belum ada data role"
            loadingMessage="Loading roles..."
        />
    );
}
```

### 3. Permission Table

```typescript
"use client";

import { usePermissions, PermissionData } from "@/hooks/usePermissions";
import DataTable, { ColumnConfig } from "./DataTable";
import Badge from "../ui/badge/Badge";

export default function PermissionTableGeneric() {
    const { permissions, isLoading, error, fetchPermissions, deletePermission } = usePermissions();

    const columns: ColumnConfig<PermissionData>[] = [
        { key: "name", label: "Nama", width: "150px" },
        {
            key: "slug",
            label: "Slug",
            width: "150px",
            render: (value: string) => (
                <code className="bg-gray-100 dark:bg-white/[0.05] px-2 py-1 rounded text-xs">
                    {value}
                </code>
            ),
        },
        { key: "description", label: "Deskripsi", width: "300px" },
    ];

    return (
        <DataTable<PermissionData>
            data={permissions}
            columns={columns}
            isLoading={isLoading}
            error={error}
            onRefresh={() => fetchPermissions(1, 10)}
            onDelete={deletePermission}
            editHref={(id) => `/user-management/permission/${id}/edit`}
            searchableFields={["name", "slug", "description"]}
            addButtonText="Add Permission"
            addButtonHref="/user-management/permission/create"
            searchPlaceholder="Cari permission..."
            emptyMessage="Belum ada data permission"
            loadingMessage="Loading permissions..."
        />
    );
}
```

## Custom Column Rendering

### Example 1: Format Date

```typescript
{
    key: "created_at",
    label: "Created Date",
    render: (value: string) => new Date(value).toLocaleDateString("id-ID")
}
```

### Example 2: Status Badge

```typescript
{
    key: "is_active",
    label: "Status",
    render: (value: boolean) => (
        <Badge color={value ? "success" : "danger"} text={value ? "Active" : "Inactive"} />
    )
}
```

### Example 3: Code Badge

```typescript
{
    key: "slug",
    label: "Slug",
    render: (value: string) => (
        <code className="bg-gray-100 px-2 py-1 rounded text-xs">{value}</code>
    )
}
```

### Example 4: List with Badge

```typescript
{
    key: "permissions",
    label: "Permissions",
    render: (value: string[]) => (
        <div className="flex flex-wrap gap-2">
            {value?.slice(0, 3).map((permission, idx) => (
                <Badge key={idx} color="primary" text={permission} />
            ))}
            {value?.length > 3 && <Badge color="secondary" text={`+${value.length - 3}`} />}
        </div>
    )
}
```

## Features

### 1. Dynamic Search
- Searches across multiple fields
- Case-insensitive
- Real-time filtering

### 2. Loading State
- Shows spinner while fetching data
- Disables refresh button

### 3. Error Handling
- Shows error banner with retry button
- Detailed error messages

### 4. Actions
- **Edit**: Links to edit page
- **Delete**: With confirmation dialog and alerts

### 5. Responsive
- Horizontal scroll on small screens
- Mobile-friendly
- Dark mode support

## Integration Steps

1. **Use in page.tsx**:

```typescript
import UserTableGeneric from "@/components/tables/UserTableGeneric";

export default function UserManagementPage() {
    return (
        <div>
            <h1>User Management</h1>
            <UserTableGeneric />
        </div>
    );
}
```

2. **Or use DataTable directly with custom hook**:

```typescript
import DataTable from "@/components/tables/DataTable";

export default function CustomPage() {
    const { data, isLoading, error } = useCustomHook();
    
    return (
        <DataTable
            data={data}
            columns={[...]}
            // ... other props
        />
    );
}
```

## Type Safety

The component is fully typed with TypeScript generics:

```typescript
DataTable<UserData>  // ✅ Strongly typed
DataTable<RoleData>  // ✅ Strongly typed
DataTable<any>       // ❌ Avoid
```

## Advantages

✅ **DRY**: One component for multiple data types
✅ **Reusable**: Use for any data structure
✅ **Maintainable**: Changes apply to all tables
✅ **Type-safe**: Full TypeScript support
✅ **Flexible**: Custom column rendering
✅ **Consistent**: Same UI/UX across the app
✅ **Easy to extend**: Add new features in one place
