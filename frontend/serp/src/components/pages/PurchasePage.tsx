import React, { useState, useEffect } from "react"
import RemoveIcon from "@mui/icons-material/Remove"
import AddIcon from "@mui/icons-material/Add"
import {
	Container,
	Paper,
	Box,
	TextField,
	Button,
	Select,
	MenuItem,
	FormControl,
	InputLabel,
	Typography,
	Stack,
	IconButton,
} from "@mui/material"
import { useSystem, SnackbarSeverity, useSnackbar } from "../../contexts/AppUIContext"
// 品目マスターデータ（例）
const itemMaster = {
	りんご: 100,
	みかん: 80,
	バナナ: 120,
	ぶどう: 50,
}

const PurchasePage: React.FC = () => {
	const [itemName, setItemName] = useState<string>("")
	const [shipmentQuantity, setShipmentQuantity] = useState<number>(0)
	const [remainingStock, setRemainingStock] = useState<number>(0)
	const { setTitle } = useSystem()
	const { showSnackbar } = useSnackbar()

	// 残在庫を自動計算
	useEffect(() => {
		setTitle("仕入登録")
		if (itemName && itemMaster[itemName as keyof typeof itemMaster] !== undefined) {
			const currentStock = itemMaster[itemName as keyof typeof itemMaster]
			const remaining = currentStock
			setRemainingStock(remaining >= 0 ? remaining : 0)
		} else {
			setRemainingStock(0)
		}
	}, [itemName, shipmentQuantity, setTitle])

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
				{/* <Typography variant="h5" component="h1" sx={{ mb: 3 }}>
					品出し登録
				</Typography> */}

				<Box component="form" onSubmit={handleSubmit}>
					<Box sx={{ display: "flex", gap: 4 }}></Box>
					<Stack spacing={3}>
						{/* 品目名 */}
						<Stack
							direction="row"
							spacing={2}
							alignItems="center"
							justifyContent="space-between"
						>
							<Typography sx={{ fontSize: "1.2rem", minWidth: "120px" }}>
								品目名
							</Typography>
							<FormControl sx={{ maxWidth: "700px", minWidth: "700px" }}>
								<Select
									id="itemName"
									value={itemName}
									onChange={(e) => setItemName(e.target.value)}
									displayEmpty
									renderValue={(value) => {
										if (value === "") {
											return "品目を選択してください"
										}
										return value
									}}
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

						<Stack
							direction="row"
							spacing={2}
							alignItems="center"
							justifyContent="space-between"
						>
							<Typography sx={{ fontSize: "1.2rem", minWidth: "120px" }}>
								仕入先
							</Typography>
							<FormControl sx={{ maxWidth: "700px", minWidth: "700px" }}>
								<Select
									id="itemName"
									value={itemName}
									onChange={(e) => setItemName(e.target.value)}
									displayEmpty
									renderValue={(value) => {
										if (value === "") {
											return "仕入先を選択してください"
										}
										return value
									}}
								>
									{Object.keys(itemMaster).map((item) => (
										<MenuItem key={item} value={item}>
											{item}
										</MenuItem>
									))}
								</Select>
							</FormControl>
						</Stack>

						<Stack
							direction="row"
							spacing={2}
							alignItems="center"
							justifyContent="space-between"
						>
							<Typography sx={{ fontSize: "1.2rem", minWidth: "120px" }}>
								仕入単価
							</Typography>
							<TextField
								id="shipmentQuantity"
								type="text"
								placeholder="仕入単価を入力してください"
								sx={{ maxWidth: "700px", minWidth: "700px" }}
							/>
						</Stack>

						{/* 品出し数 */}
						<Stack direction="row" spacing={8} alignItems="left">
							<Typography sx={{ width: 230, fontSize: "1.2rem" }}>個数</Typography>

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

						{/* 残在庫（自動計算） */}
						<Stack
							direction="row"
							spacing={2}
							alignItems="center"
							justifyContent="space-between"
							sx={{ mb: 4 }}
						>
							<Typography sx={{ fontSize: "1.2rem", minWidth: "120px" }}>
								入数
							</Typography>
							<TextField
								id="remainingStock"
								type="number"
								value={remainingStock}
								sx={{
									maxWidth: "700px",
									minWidth: "700px",
									"& .MuiInputBase-input.Mui-disabled": {
										color: "rgba(0, 0, 0, 0.87)",
										WebkitTextFillColor: "rgba(0, 0, 0, 0.87)",
									},
									"& .MuiOutlinedInput-root.Mui-disabled": {
										backgroundColor: "#f5f5f5",
									},
								}}
								inputProps={{
									style: { textAlign: "right" },
								}}
								fullWidth
								disabled
							/>
						</Stack>

						{/* 登録ボタン */}
						<Box sx={{ display: "flex", justifyContent: "center" }}>
							<Button
								type="submit"
								variant="contained"
								color="primary"
								size="large"
								sx={{ width: "500px" }}
							>
								登録
							</Button>
						</Box>
					</Stack>
				</Box>
			</Paper>
		</Container>
	)
}

export default PurchasePage
