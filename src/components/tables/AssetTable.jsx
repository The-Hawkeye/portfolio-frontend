import {

    Table,
    TableHead,
    TableBody,
    TableCell,
    TableRow,
    Paper,
    TableContainer

} from "@mui/material";

export default function AssetTable({
    assets
}) {

    return (

        <TableContainer
            component={Paper}
        >

            <Table>

                <TableHead>

                    <TableRow>

                        <TableCell>
                            Name
                        </TableCell>

                        <TableCell>
                            Type
                        </TableCell>

                        <TableCell>
                            Value
                        </TableCell>

                        <TableCell>
                            Acquisition Date
                        </TableCell>

                    </TableRow>

                </TableHead>

                <TableBody>

                    {
                        assets.map(
                            asset => (

                                <TableRow
                                    key={
                                        asset.id
                                    }
                                >

                                    <TableCell>
                                        {
                                            asset.assetName
                                        }
                                    </TableCell>

                                    <TableCell>
                                        {
                                            asset.assetType
                                        }
                                    </TableCell>

                                    <TableCell>
                                        ₹
                                        {
                                            Number(
                                                asset.currentValue
                                            ).toLocaleString()
                                        }
                                    </TableCell>

                                    <TableCell>
                                        {
                                            asset.acquisitionDate
                                        }
                                    </TableCell>

                                </TableRow>

                            )
                        )
                    }

                </TableBody>

            </Table>

        </TableContainer>
    );
}