import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";

export default function DataTable({

    columns,

    rows

}) {

    return (

        <TableContainer
            component={Paper}
        >

            <Table>

                <TableHead>

                    <TableRow>

                        {
                            columns.map(
                                column => (

                                    <TableCell
                                        key={
                                            column.field
                                        }
                                    >

                                        {
                                            column.headerName
                                        }

                                    </TableCell>

                                )
                            )
                        }

                    </TableRow>

                </TableHead>

                <TableBody>

                    {
                        rows.map(
                            row => (

                                <TableRow
                                    key={
                                        row.id
                                    }
                                >

                                    {
                                        columns.map(
                                            column => (

                                                <TableCell
                                                    key={
                                                        column.field
                                                    }
                                                >

                                                    {
                                                        row[
                                                            column.field
                                                        ]
                                                    }

                                                </TableCell>

                                            )
                                        )
                                    }

                                </TableRow>

                            )
                        )
                    }

                </TableBody>

            </Table>

        </TableContainer>

    );
}