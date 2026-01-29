import React, { useState, useEffect } from "react"
import {
	Container,
	Paper,
	Box,
	TextField,
	Button,
	Select,
	MenuItem,
	FormControl,
	Typography,
	Stack,
	IconButton,
} from "@mui/material"
import RemoveIcon from "@mui/icons-material/Remove"
import AddIcon from "@mui/icons-material/Add"
import { useSystem, SnackbarSeverity, useSnackbar } from "../../contexts/AppUIContext"

// 品目マスターデータ
const itemMaster = {
	りんご: 100,
	みかん: 80,
	バナナ: 120,
	ぶどう: 50,
}


const SendUpPage: React.FC = () => {
	const [itemName, setItemName] = useState("")
	const [shipmentQuantity, setShipmentQuantity] = useState(0)
	const [remainingStock, setRemainingStock] = useState(0)
	const { setTitle } = useSystem()
	const { showSnackbar } = useSnackbar()

	useEffect(() => {
		setTitle("廃棄登録")
		if (itemName && itemMaster[itemName as keyof typeof itemMaster]) {
			setRemainingStock(itemMaster[itemName as keyof typeof itemMaster])
		} else {
			setRemainingStock(0)
		}
	}, [itemName, setTitle])

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		showSnackbar(
			`品目: ${itemName}\n廃棄数: ${shipmentQuantity}\n廃棄後残在庫: ${remainingStock}`,
			SnackbarSeverity.SUCCESS
		)
	}

	return (
		<Container maxWidth="lg" sx={{ py: 4 }}>
			<Paper elevation={3} sx={{ p: 9, border: "2px solid #ccc" }}>
				<Box component="form" onSubmit={handleSubmit}>
					{/* ====== 2カラムレイアウト ====== */}
					<Box sx={{ display: "flex", gap: 4 }}>
						{/* ラベル列 */}
						<Stack spacing={4}>
							{/* 品目名 */}
							<Stack direction="row" alignItems="center">
								<Typography sx={{ width: 230, fontSize: "1.2rem" }}>
									品目名
								</Typography>

								<FormControl sx={{ width: 700 }}>
									<Select
										value={itemName}
										onChange={(e) => setItemName(e.target.value)}
										displayEmpty
										renderValue={(value) =>
											value === "" ? "品目を選択してください" : value
										}
									>
										<MenuItem value="">品目を選択してください</MenuItem>
										{Object.keys(itemMaster).map((item) => (
											<MenuItem key={item} value={item}>
												{item}
											</MenuItem>
										))}
									</Select>
								</FormControl>
							</Stack>

							{/* ストック棚在庫数 */}
							<Stack direction="row" alignItems="center">
								<Typography sx={{ width: 230, fontSize: "1.2rem" }}>
									ストック棚在庫数
								</Typography>

								<TextField
									type="number"
									value={remainingStock}
									disabled
									sx={{
										width: 220,
										"& .MuiInputBase-input": {
											textAlign: "right",
										},
										"& .MuiInputBase-input.Mui-disabled": {
											color: "rgba(0, 0, 0, 0.87)",
											WebkitTextFillColor: "rgba(0, 0, 0, 0.87)",
										},
										"& .MuiOutlinedInput-root.Mui-disabled": {
											backgroundColor: "#f5f5f5",
										},
									}}
								/>
							</Stack>

							{/* 品出し数 */}
							<Stack direction="row" alignItems="center">
								<Typography sx={{ width: 230, fontSize: "1.2rem" }}>
									品出し数
								</Typography>

								<Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
									<IconButton
										onClick={() => setShipmentQuantity((v) => Math.max(0, v - 1))}
									>
										<RemoveIcon />
									</IconButton>

									<Typography
										sx={{
											minWidth: 80,
											textAlign: "center",
											fontSize: "1.5rem",
											border: "1px solid #ccc",
											borderRadius: 1,
											py: 1,
										}}
									>
										{shipmentQuantity}
									</Typography>

									<IconButton onClick={() => setShipmentQuantity((v) => v + 1)}>
										<AddIcon />
									</IconButton>
								</Box>
							</Stack>
						</Stack>
					</Box>

					{/* 登録ボタン */}
					<Box sx={{ mt: 6, display: "flex", justifyContent: "center" }}>
						<Button
							type="submit"
							variant="contained"
							size="large"
							sx={{ width: 500 }}
						>
							登録
						</Button>
					</Box>
				</Box>
			</Paper>
		</Container>
	)
}

export default SendUpPage
