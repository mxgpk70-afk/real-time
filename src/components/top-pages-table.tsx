import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const topPages = [
  { path: "/", views: "2,458" },
  { path: "/pricing", views: "1,982" },
  { path: "/blog/new-features", views: "1,534" },
  { path: "/about", views: "1,102" },
  { path: "/contact", views: "876" },
]

export function TopPagesTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Page Path</TableHead>
          <TableHead className="text-right">Views</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {topPages.map((page) => (
          <TableRow key={page.path}>
            <TableCell>
              <div className="font-medium">{page.path}</div>
            </TableCell>
            <TableCell className="text-right">{page.views}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
