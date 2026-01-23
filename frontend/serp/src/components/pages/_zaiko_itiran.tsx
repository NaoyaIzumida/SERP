import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import MuiButton from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";


type StockItem = {
  productId: string;
  productName: string;
  unitsPerPackage: number;
  backStock: number;
  frontStock: number;
  itemGroup?: string;
};

const stockData: StockItem[] = [
  { productId: "P001", productName: "チョコパイ", unitsPerPackage: 10, backStock: 2, frontStock: 4, itemGroup: "菓子" },
  { productId: "P002", productName: "たべっこどうぶつ", unitsPerPackage: 3, backStock: 2, frontStock: 2, itemGroup: "菓子" },
  { productId: "P003", productName: "ドーナツ", unitsPerPackage: 10, backStock: 2, frontStock: 0, itemGroup: "菓子" },
  { productId: "P004", productName: "ブラックサンダー", unitsPerPackage: 10, backStock: 1, frontStock: 1, itemGroup: "菓子" },
  { productId: "P005", productName: "カリカリ梅", unitsPerPackage: 12, backStock: 2, frontStock: 0, itemGroup: "菓子" },
  { productId: "P006", productName: "ブタメン", unitsPerPackage: 1, backStock: 8, frontStock: 10, itemGroup: "菓子" },
  { productId: "P007", productName: "こつぶっこ", unitsPerPackage: 4, backStock: 3, frontStock: 0, itemGroup: "菓子" },
  { productId: "P008", productName: "こんにゃくゼリー", unitsPerPackage: 12, backStock: 3, frontStock: 2, itemGroup: "菓子" },
  { productId: "P009", productName: "キッチンペーパー", unitsPerPackage: 1, backStock: 30, frontStock: 5, itemGroup: "備品" },
  { productId: "P010", productName: "ガムテープ", unitsPerPackage: 1, backStock: 2, frontStock: 1, itemGroup: "備品" },
];

export default function Sample(): JSX.Element {
  const [productNameQuery, setProductNameQuery] = useState("");
  const [itemGroupQuery, setItemGroupQuery] = useState("");
  const [searchResults, setSearchResults] = useState<StockItem[]>(stockData);

  const handleSearch = () => {
    let results = stockData;

    if (productNameQuery.trim()) {
      results = results.filter((item) => item.productName === productNameQuery);
    }

    if (itemGroupQuery.trim()) {
      results = results.filter((item) => item.itemGroup === itemGroupQuery);
    }

    setSearchResults(results);
  };

  return (
    <div className="size-full flex items-center justify-center bg-gray-50" style={{ paddingLeft: '3%', paddingRight: '5%', paddingBottom: '10%' }}>
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8">
        <h1 className="mb-10">在庫一覧</h1>

        <div style={{ marginBottom: 50 }}>
          <Box sx={{ my: 1, display: "flex", alignItems: "center", gap: 2 }}>
            <Box sx={{ width: 120, textAlign: "right" }}>
              <Typography>商品名</Typography>
            </Box>
            <FormControl fullWidth size="small">
              <InputLabel id="product-select-label">商品名</InputLabel>
              <Select
                labelId="product-select-label"
                value={productNameQuery}
                label="商品名"
                onChange={(e) => {
                  setProductNameQuery(e.target.value as string);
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

          <Box sx={{ my: 1, display: "flex", alignItems: "center", gap: 2, marginTop: 3 }}>
            <Box sx={{ width: 120, textAlign: "right" }}>
              <Typography>品目グループ</Typography>
            </Box>
            <FormControl fullWidth size="small">
              <InputLabel id="product-select-label">品目グループ</InputLabel>
              <Select
                labelId="product-select-label"
                value={itemGroupQuery}
                label="品目グループ"
                onChange={(e) => {
                  setItemGroupQuery(e.target.value as string);
                }}
              >
                <MenuItem value="">すべて</MenuItem>
                {Array.from(new Set(stockData.map((s) => s.itemGroup).filter(Boolean))).map((group) => (
                  <MenuItem key={group} value={group}>
                    {group}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ my: 1, display: "flex", alignItems: "center", gap: 3, pt: 3, justifyContent: "flex-end" }}>
            <MuiButton variant="contained" onClick={handleSearch}>
              検索
            </MuiButton>
          </Box>
        </div>

        <div style={{ border: "1px solid #e0e0e0", borderRadius: 6, overflow: "hidden", marginTop: 24 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
            <thead style={{ background: "#f5f5f5" }}>
              <tr>
                <th style={{ padding: 18, textAlign: "center", borderRight: "1px solid #e0e0e0" }}>商品名</th>
                <th style={{ padding: 12, textAlign: "center", borderRight: "1px solid #e0e0e0" }}>ストック棚</th>
                <th style={{ padding: 12, textAlign: "center", borderRight: "1px solid #e0e0e0" }}>販売棚</th>
                <th style={{ padding: 12, textAlign: "center", borderRight: "1px solid #e0e0e0" }}>合計在庫</th>
                <th style={{ padding: 12, textAlign: "center" }}>品目グループ別</th>
              </tr>
            </thead>
            <tbody>
              {searchResults.length > 0 ? (
                searchResults.map((item) => {
                  const totalQuantity = (item.backStock || 0) + (item.frontStock || 0);
                  const totalUnits = totalQuantity * item.unitsPerPackage;
                  return (
                    <tr key={item.productId} style={{ borderTop: "1px solid #e0e0e0" }}>
                      <td style={{ padding: 12, borderRight: "1px solid #e0e0e0", width: "40%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.productName}</td>
                      <td style={{ padding: 12, textAlign: "right", borderRight: "1px solid #e0e0e0" }}>{(item.backStock || 0) * item.unitsPerPackage}</td>
                      <td style={{ padding: 12, textAlign: "right", borderRight: "1px solid #e0e0e0" }}>{(item.frontStock || 0) * item.unitsPerPackage}</td>
                      <td style={{ padding: 12, textAlign: "right", borderRight: "1px solid #e0e0e0" }}>{totalUnits}</td>
                      <td style={{ padding: 12, textAlign: "center" }}>{item.itemGroup}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={10} style={{ padding: 24, textAlign: "center", color: "#999" }}>
                    検索結果がありません
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
