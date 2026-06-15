import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from '@mui/material';

export default function DataTable({ columns, rows, sortConfig, onSort }) {
  return (
    <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e4ebf5', borderRadius: 4 }}>
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell key={column.field} align={column.align || 'left'}>
                {column.sortable ? (
                  <TableSortLabel
                    active={sortConfig?.field === column.field}
                    direction={sortConfig?.direction || 'asc'}
                    onClick={() => onSort?.(column.field)}
                  >
                    {column.headerName}
                  </TableSortLabel>
                ) : (
                  column.headerName
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={row.id || `${row.district || row.name}-${index}`} hover>
              {columns.map((column) => (
                <TableCell key={column.field} align={column.align || 'left'}>
                  {column.render ? column.render(row[column.field], row) : row[column.field]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
