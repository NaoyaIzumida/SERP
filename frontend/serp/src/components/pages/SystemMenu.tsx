import { Box, Button, Grid, Paper, Typography } from "@mui/material"
import { DataGrid, GridColDef } from "@mui/x-data-grid"
import { useSystem, eSystemType } from "../../contexts/AppUIContext"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const FOOTER_SPACE = 150

const buttons = [
	{ label: "月締め処理", system: eSystemType.GETSUJI },
	{ label: "在庫管理", system: eSystemType.GETSUJI },
	{ label: "販売管理", system: eSystemType.GETSUJI },
]

interface StockAlert {
	id: string
	itemName: string
	currentQty: number
	thresholdQty: number
}

const columns: GridColDef[] = [
	{
		field: "itemName",
		headerName: "品目名",
		flex: 2,
	},
	{
		field: "currentQty",
		headerName: "総在庫数",
		type: "number",
		flex: 1,
	},
	{
		field: "thresholdQty",
		headerName: "アラート基準個数",
		type: "number",
		flex: 1,
	},
]

const DashbordPage = () => {
	const navigate = useNavigate()
	const { setTitle, setSystem } = useSystem()

	// 仮データ（後で API 連携）
	const [stockAlerts] = useState<StockAlert[]>([
		{ id: "1", itemName: "アルコールティッシュ", currentQty: 5, thresholdQty: 10 },
		{ id: "2", itemName: "ペーパータオル", currentQty: 3, thresholdQty: 5 },
	])

	useEffect(() => {
		setTitle("システムメニュー")
		setSystem(eSystemType.NONE)
		localStorage.setItem("systemType", eSystemType.NONE)
	}, [])

	const handleClick = (system: eSystemType) => {
		localStorage.setItem("systemType", system)
		setSystem(system)

		if (system === eSystemType.GETSUJI) {
			navigate("/UploadPage")
		}
	}

	return (
		<Box
			sx={{
				minHeight: "100vh",
				display: "flex",
				flexDirection: "column",
				paddingBottom: `${FOOTER_SPACE}px`,
			}}
		>
			{/* システムメニュー */}
			<Box
				sx={{
					flex: 1,
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
				}}
			>
				<Grid container spacing={2} sx={{ maxWidth: 1200, height: 280 }}>
					{buttons.map(({ label, system }, index) => (
						<Grid item xs key={index}>
							<Button
								variant="contained"
								fullWidth
								sx={{
									height: "100%",
									textTransform: "none",
									fontSize: "1.5rem",
								}}
								onClick={() => handleClick(system)}
							>
								{label}
							</Button>
						</Grid>
					))}
				</Grid>
			</Box>

			{/* 在庫アラート */}
			<Paper
				elevation={2}
				sx={{
					mx: 2,
					mb: 2,
					p: 2,
					backgroundColor: "#fafafa",
				}}
			>
				<Typography variant="h6" sx={{ mb: 1 }}>
					在庫アラート
				</Typography>

				{/* 横幅を制限 */}
				<Box
					sx={{
						maxWidth: 1300, // ← ここがポイント（約半分）
						mx: "auto", // ← 中央寄せ
						height: 260,
					}}
				>
					<DataGrid
						rows={stockAlerts}
						columns={columns}
						getRowId={(row) => row.id}
						hideFooter
						disableRowSelectionOnClick
						getRowClassName={(params) =>
							params.row.currentQty < params.row.thresholdQty ? "stock-alert-row" : ""
						}
						sx={{
							backgroundColor: "#fff",
							"& .stock-alert-row": {
								backgroundColor: "#fdecea",
							},
						}}
					/>
				</Box>
			</Paper>
		</Box>
	)
}

export default DashbordPage
