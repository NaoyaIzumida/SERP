import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

// 商品マスタ
const productMaster = [
  { productId: "P001", productName: "ミニドーナツ", unitsPerPackage: 20 },
  { productId: "P002", productName: "たべっこどうぶつ", unitsPerPackage: 30 },
  { productId: "P003", productName: "じゃがりこ", unitsPerPackage: 15 },
  { productId: "P004", productName: "カリカリ梅", unitsPerPackage: 10 },
  { productId: "P005", productName: "こんにゃくゼリー", unitsPerPackage: 24 },
  { productId: "P006", productName: "餅太郎", unitsPerPackage: 8 },
  { productId: "P007", productName: "おやつカルパス", unitsPerPackage: 50 },
  { productId: "P008", productName: "ブラックサンダー", unitsPerPackage: 20 },
];

const consumptionDestinations = [
  { id: "D001", name: "消費" },
  { id: "D002", name: "廃棄" },
  { id: "D003", name: "その他" },
];

export default function ConsumptionRegister() {
  const [selectedProductId, setSelectedProductId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [destinationId, setDestinationId] = useState("");
  const [remarks, setRemarks] = useState("");

  const selectedProduct = productMaster.find(
    (p) => p.productId === selectedProductId
  );

  const handleRegister = () => {
    if (!selectedProductId || !quantity || !destinationId) {
      alert("商品・個数・消費先は必須です");
      return;
    }

    console.log({
      productId: selectedProductId,
      productName: selectedProduct?.productName,
      quantity: Number(quantity),
      unitsPerPackage: selectedProduct?.unitsPerPackage,
      destinationId,
      remarks,
    });

    alert("消費情報を登録しました");

    setSelectedProductId("");
    setQuantity("");
    setDestinationId("");
    setRemarks("");
  };

  return (
    <div className="size-full flex items-center justify-center bg-gray-50" style={{ paddingLeft: '3%', paddingRight: '5%' }}>
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8">
        <h1 className="mb-10">消費登録</h1>

        {/* 商品選択 */}
        <Box sx={{ my: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 128, textAlign: 'right' }}>
            <Typography>商品名</Typography>
          </Box>
          <FormControl sx={{ flex: 1 }}>
            <InputLabel id="product-label">商品を選択</InputLabel>
            <Select
              labelId="product-label"
              value={selectedProductId}
              label="商品を選択"
              onChange={(e) => setSelectedProductId(e.target.value)}
            >
              {productMaster.map((product) => (
                <MenuItem key={product.productId} value={product.productId}>
                  {product.productName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* 在庫数 */}
        <Box sx={{ my: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 128, textAlign: 'right' }}>
            <Typography>在庫数</Typography>
          </Box>
          <Box
            sx={{
              flex: 1,
              px: 1.5,
              py: 1,
              bgcolor: "#f5f5f5",
              borderRadius: 1,
              color: "text.secondary",
              border: "1px solid rgba(0,0,0,0.08)",
              display: "flex",
              alignItems: "center",
              height: 40,
            }}
          >
            {selectedProduct ? selectedProduct.unitsPerPackage : "—"}
          </Box>
        </Box>

        {/* 消費個数 */}
        <Box sx={{ my: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 128, textAlign: 'right' }}>
            <Typography>消費個数</Typography>
          </Box>
          <TextField
            sx={{ flex: 1 }}
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value.replace(/\D/, ""))}
            placeholder="個数を入力"
          />
        </Box>

        {/* 備考 */}
        <Box sx={{ my: 2, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <Box sx={{ width: 128, textAlign: 'right', pt: 1 }}>
            <Typography>備考</Typography>
          </Box>
          <TextField
            sx={{ flex: 1 }}
            multiline
            rows={3}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="備考を入力（任意）"
          />
        </Box>

        {/* 登録ボタン */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", pt: 3 }}>
          <Button variant="contained" onClick={handleRegister}>
            登録
          </Button>
        </Box>
      </div>
    </div>
  );
}
