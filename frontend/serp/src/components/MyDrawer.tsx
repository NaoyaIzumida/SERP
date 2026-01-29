import { Collapse, Drawer } from "@mui/material"
import Box from "@mui/material/Box"
import List from "@mui/material/List"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import ListSubheader from "@mui/material/ListSubheader"
import Toolbar from "@mui/material/Toolbar"
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined"
import MergeOutlinedIcon from "@mui/icons-material/MergeOutlined"
import TopicInfoIcon from "@mui/icons-material/Topic"
import { NavLink } from "react-router-dom"
import { lightBlue } from "@mui/material/colors"
import { useContext, useState } from "react"
import { menuContext } from "../contexts/AppState"
import { eSystemType, useSystem } from "../contexts/AppUIContext"
import SystemMenuIcon from "@mui/icons-material/Dashboard"
import { ExpandLess, ExpandMore } from "@mui/icons-material"
import MenuIcon from "@mui/icons-material/Menu"
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts"

type Props = {
	open: boolean
}

export const MyDrawer = (props: Props) => {
	const context = useContext(menuContext)
	if (!context) {
		throw new Error("MenuComponent must be used within a MenuProvider")
	}
	const { isOpened, setOpened } = context
	const systemContext = useSystem()
	const [isMstToggled, setMstToggle] = useState(true)
	const [isMonthlyToggled, setMonthlyToggle] = useState(true)

	return (
		<Drawer
			sx={{
				width: 250,
				flexShrink: 0,
				"& .MuiDrawer-paper": {
					width: 250,
				},
			}}
			variant="persistent"
			anchor="left"
			open={props.open}
		>
			<Toolbar />
			<Box
				sx={{
					height: "100%",
					display: "flex",
					flexDirection: "column",
				}}
			>
				{/* メニューリスト（上部） */}
				<List sx={{ flexGrow: 1, overflow: "auto" }}>
					<ListSubheader component="div" inset>
						Select Menu
					</ListSubheader>

					{/* システムメニューは常に表示 */}
					<ListItemButton
						component={NavLink}
						to={"/SystemMenu"}
						sx={{ '&[aria-current="page"]': { bgcolor: lightBlue["50"] } }}
						onClick={() => setOpened(!isOpened)}
						end
					>
						<ListItemIcon>
							<SystemMenuIcon />
						</ListItemIcon>
						<ListItemText primary="SystemMenu" />
					</ListItemButton>

					{/* 月締め処理システムへ遷移した場合のみ表示 */}
					{systemContext.system === eSystemType.GETSUJI && (
						<>
							{/* 月締めメニュー */}
							<ListItemButton onClick={() => setMonthlyToggle(!isMonthlyToggled)}>
								<ListItemIcon>
									<MenuIcon />
								</ListItemIcon>
								<ListItemText primary={"月締めメニュー"} />
								{isMonthlyToggled ? <ExpandLess /> : <ExpandMore />}
							</ListItemButton>

							{/* 月締めメニュー - リスト */}
							<Collapse in={isMonthlyToggled} timeout="auto" unmountOnExit>
								<List component="div" disablePadding>
									{/* 月締めメニュー > マスタ */}
									<ListItemButton
										onClick={() => setMstToggle(!isMstToggled)}
										sx={{
											pl: 3,
											'&[aria-current="page"]': { bgcolor: lightBlue["50"] },
										}}
									>
										<ListItemIcon>
											<ManageAccountsIcon />
										</ListItemIcon>
										<ListItemText primary={"マスタ"} />
										{isMstToggled ? <ExpandLess /> : <ExpandMore />}
									</ListItemButton>

									{/* 月締めメニュー > マスタ - リスト */}
									<Collapse in={isMstToggled} timeout="auto" unmountOnExit>
										<List component="div" disablePadding>
											{/* 月締めメニュー > マスタ > 案件情報 */}
											<ListItemButton
												component={NavLink}
												to={"/TopicInfoMstPage"}
												sx={{
													pl: 4,
													'&[aria-current="page"]': {
														bgcolor: lightBlue["50"],
													},
												}}
												onClick={() => setOpened(!isOpened)}
												end
											>
												<ListItemIcon>
													<TopicInfoIcon />
												</ListItemIcon>
												<ListItemText primary="案件情報" />
											</ListItemButton>
										</List>
									</Collapse>

									{/* 月締めメニュー > UPLOAD */}
									<ListItemButton
										component={NavLink}
										to={"/UploadPage"}
										sx={{
											pl: 3,
											'&[aria-current="page"]': { bgcolor: lightBlue["50"] },
										}}
										onClick={() => setOpened(!isOpened)}
										end
									>
										<ListItemIcon>
											<FileUploadOutlinedIcon />
										</ListItemIcon>
										<ListItemText primary={"UPLOAD"} />
									</ListItemButton>

									{/* 月締めメニュー > MERGE */}
									<ListItemButton
										component={NavLink}
										to={"/MergePage"}
										sx={{
											pl: 3,
											'&[aria-current="page"]': { bgcolor: lightBlue["50"] },
										}}
										onClick={() => setOpened(!isOpened)}
										end
									>
										<ListItemIcon>
											<MergeOutlinedIcon />
										</ListItemIcon>
										<ListItemText primary="MERGE" />
									</ListItemButton>

									{/* 月締めメニュー > 仕入 */}
									<ListItemButton
										component={NavLink}
										to={"/PurchasePage"}
										sx={{
											pl: 3,
											'&[aria-current="page"]': { bgcolor: lightBlue["50"] },
										}}
										onClick={() => setOpened(!isOpened)}
										end
									>
										<ListItemIcon>
											<MergeOutlinedIcon />
										</ListItemIcon>
										<ListItemText primary="仕入登録" />
									</ListItemButton>

									{/* 月締めメニュー > 消費登録 */}
									<ListItemButton
										component={NavLink}
										to={"/ConsumptionPage"}
										sx={{
											pl: 3,
											'&[aria-current="page"]': { bgcolor: lightBlue["50"] },
										}}
										onClick={() => setOpened(!isOpened)}
										end
									>
										<ListItemIcon>
											<MergeOutlinedIcon />
										</ListItemIcon>
										<ListItemText primary="消費登録" />
									</ListItemButton>
								</List>
							</Collapse>
						</>
					)}
				</List>
			</Box>
		</Drawer>
	)
}
