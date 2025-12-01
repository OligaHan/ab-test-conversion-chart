import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import type { ChartPointType } from '../../types/dataTypes';

export function ConversionsTable({ chartData, variationNames }: { chartData: ChartPointType[], variationNames: string[] }) {
    return (
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                    <TableCell>Date</TableCell>
                    {variationNames.map((name) => (
                        <TableCell key={name} align="right">{name}, %</TableCell>
                    ))}
                        
                    </TableRow>
                </TableHead>
                <TableBody>
                {chartData.map((row) => (
                    <TableRow
                        key={row.date}
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                    <TableCell component="th" scope="row">{row.date}</TableCell>
                    {variationNames.map((name) => (
                        <TableCell key={name} align="right">
                            {typeof row[name] === 'number' 
                                ? row[name].toFixed(2) + '%'
                                : '-'}</TableCell>
                    ))}
                    </TableRow>
                ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}