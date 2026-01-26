import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import MuiButton from "@mui/material/Button"
import FormControl from "@mui/material/FormControl"
import InputLabel from "@mui/material/InputLabel"
import Select from "@mui/material/Select"
import MenuItem from "@mui/material/MenuItem"
import { eSystemType, useSystem } from "../../contexts/AppUIContext"
import React, { useState, useEffect } from "react"
import Link from "@mui/material/Link"

type StockItem = {
	productId: string
	productName: string
	unitsPerPackage: number
	backStock: number
	frontStock: number
	itemGroup?: string
}

const stockData: StockItem[] = [
	{
		productId: "P009",
		productName: "キッチンペーパー",
		unitsPerPackage: 1,
		backStock: 30,
		frontStock: 5,
		itemGroup: "備品",
	},
	{
		productId: "P010",
		productName: "ガムテープ",
		unitsPerPackage: 1,
		backStock: 2,
		frontStock: 1,
		itemGroup: "備品",
	},
	{
		productId: "P011",
		productName: "ボールペン",
		unitsPerPackage: 10,
		backStock: 50,
		frontStock: 10,
		itemGroup: "備品",
	},
	{
		productId: "P012",
		productName: "シャープペンシル",
		unitsPerPackage: 5,
		backStock: 20,
		frontStock: 5,
		itemGroup: "備品",
	},
	{
		productId: "P013",
		productName: "コピー用紙(A4)",
		unitsPerPackage: 500,
		backStock: 10,
		frontStock: 2,
		itemGroup: "備品",
	},
	{
		productId: "P014",
		productName: "付箋",
		unitsPerPackage: 12,
		backStock: 15,
		frontStock: 4,
		itemGroup: "備品",
	},
	{
		productId: "P015",
		productName: "ティッシュペーパー",
		unitsPerPackage: 5,
		backStock: 12,
		frontStock: 3,
		itemGroup: "備品",
	},
	{
		productId: "P016",
		productName: "アルコールスプレー",
		unitsPerPackage: 1,
		backStock: 8,
		frontStock: 2,
		itemGroup: "備品",
	},
]

export default function Sample(): JSX.Element {
	const [productNameQuery, setProductNameQuery] = useState("")
	const [itemGroupQuery, setItemGroupQuery] = useState("")
	const [searchResults, setSearchResults] = useState<StockItem[]>(stockData)
	const { setTitle, setSystem } = useSystem()
	const handleSearch = () => {
		let results = stockData

		if (productNameQuery.trim()) {
			results = results.filter((item) => item.productName === productNameQuery)
		}

		if (itemGroupQuery.trim()) {
			results = results.filter((item) => item.itemGroup === itemGroupQuery)
		}

		setSearchResults(results)
	}

	// Initialize
	useEffect(() => {
		setTitle("在庫一覧")
		setSystem(eSystemType.GETSUJI)
	}, [])

	return (
		<div
			className="size-full flex items-center justify-center bg-gray-50"
			style={{ paddingLeft: "3%", paddingRight: "5%", paddingBottom: "10%" }}
		>
			<div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8">
				<div style={{ marginBottom: 50 }}>
					<Box sx={{ my: 1, display: "flex", alignItems: "center", gap: 2 }}>
						<Box sx={{ width: 120, textAlign: "right" }}>
							<Typography>品目名</Typography>
						</Box>
						<FormControl fullWidth size="small">
							<InputLabel id="product-select-label">品目名</InputLabel>
							<Select
								labelId="product-select-label"
								value={productNameQuery}
								label="品目名"
								onChange={(e) => {
									setProductNameQuery(e.target.value as string)
								}}
							>
								<MenuItem value="">すべて</MenuItem>
								{stockData.map((s) => (
									<MenuItem key={s.productId} value={s.productName}>
										{s.productName}
									</MenuItem>
								))}
							</Select>
						</FormControl>
					</Box>

					<Box
						sx={{
							my: 1,
							display: "flex",
							alignItems: "center",
							gap: 3,
							pt: 3,
							justifyContent: "flex-end",
						}}
					>
						<MuiButton variant="contained" onClick={handleSearch}>
							検索
						</MuiButton>
					</Box>
				</div>

				<div
					style={{
						border: "1px solid #e0e0e0",
						borderRadius: 6,
						overflow: "hidden",
						marginTop: 24,
					}}
				>
					<table
						style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}
					>
						<thead style={{ background: "#f5f5f5" }}>
							<tr>
								<th
									style={{
										padding: 18,
										textAlign: "center",
										borderRight: "1px solid #e0e0e0",
									}}
								>
									品目名
								</th>
								<th
									style={{
										padding: 12,
										textAlign: "center",
										borderRight: "1px solid #e0e0e0",
									}}
								>
									ストック棚
								</th>
								<th
									style={{
										padding: 12,
										textAlign: "center",
										borderRight: "1px solid #e0e0e0",
									}}
								>
									合計在庫
								</th>
							</tr>
						</thead>
						<tbody>
							{searchResults.length > 0 ? (
								searchResults.map((item) => {
									const totalQuantity =
										(item.backStock || 0) + (item.frontStock || 0)
									const totalUnits = totalQuantity * item.unitsPerPackage
									return (
										<tr
											key={item.productId}
											style={{ borderTop: "1px solid #e0e0e0" }}
										>
											<td
												style={{
													padding: 12,
													borderRight: "1px solid #e0e0e0",
													width: "40%",
													overflow: "hidden",
													textOverflow: "ellipsis",
													whiteSpace: "nowrap",
												}}
											>
												<Link
													href="#"
													underline="hover"
													sx={{
														cursor: "pointer",
														color: "#000",
														fontWeight: "bold",
														"&:hover": {
															color: "#575757",
														},
													}}
												>
													{item.productName}
												</Link>
											</td>
											<td
												style={{
													padding: 12,
													textAlign: "right",
													borderRight: "1px solid #e0e0e0",
												}}
											>
												{(item.backStock || 0) * item.unitsPerPackage}
											</td>
											<td
												style={{
													padding: 12,
													textAlign: "right",
													borderRight: "1px solid #e0e0e0",
												}}
											>
												{totalUnits}
											</td>
										</tr>
									)
								})
							) : (
								<tr>
									<td
										colSpan={10}
										style={{ padding: 24, textAlign: "center", color: "#999" }}
									>
										検索結果がありません
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	)
}
