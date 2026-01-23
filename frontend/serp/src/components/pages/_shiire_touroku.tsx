import React, { useState } from "react";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import MuiButton from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

// モックデータ：商品マスタ
const productMaster = [
  { productId: "P001", productName: "りんご", unitsPerPackage: 20 },
  { productId: "P002", productName: "みかん", unitsPerPackage: 30 },
  { productId: "P003", productName: "バナナ", unitsPerPackage: 15 },
  { productId: "P004", productName: "ぶどう", unitsPerPackage: 10 },
  { productId: "P005", productName: "トマト", unitsPerPackage: 24 },
  { productId: "P006", productName: "キャベツ", unitsPerPackage: 8 },
  { productId: "P007", productName: "じゃがいも", unitsPerPackage: 50 },
  { productId: "P008", productName: "玉ねぎ", unitsPerPackage: 40 },
];

// モックデータ：単価マスタ（品目ID、仕入先ID、仕入先名、標準単価）
const priceMaster = [
  { productId: "P001", supplierId: "S001", supplierName: "A商事", standardPrice: 1200 },
  { productId: "P001", supplierId: "S002", supplierName: "B物産", standardPrice: 1150 },
  { productId: "P001", supplierId: "S004", supplierName: "山田青果", standardPrice: 1100 },
  { productId: "P002", supplierId: "S001", supplierName: "A商事", standardPrice: 800 },
  { productId: "P002", supplierId: "S003", supplierName: "C流通", standardPrice: 850 },
  { productId: "P002", supplierId: "S005", supplierName: "関東フルーツ", standardPrice: 780 },
  { productId: "P003", supplierId: "S002", supplierName: "B物産", standardPrice: 600 },
  { productId: "P003", supplierId: "S003", supplierName: "C流通", standardPrice: 580 },
  { productId: "P003", supplierId: "S006", supplierName: "南国商会", standardPrice: 550 },
  { productId: "P004", supplierId: "S001", supplierName: "A商事", standardPrice: 2000 },
  { productId: "P004", supplierId: "S005", supplierName: "関東フルーツ", standardPrice: 1950 },
  { productId: "P005", supplierId: "S004", supplierName: "山田青果", standardPrice: 900 },
  { productId: "P005", supplierId: "S007", supplierName: "田中農園", standardPrice: 850 },
  { productId: "P005", supplierId: "S008", supplierName: "グリーンマート", standardPrice: 880 },
  { productId: "P006", supplierId: "S004", supplierName: "山田青果", standardPrice: 400 },
  { productId: "P006", supplierId: "S007", supplierName: "田中農園", standardPrice: 380 },
  { productId: "P006", supplierId: "S009", supplierName: "野菜卸センター", standardPrice: 420 },
  { productId: "P007", supplierId: "S007", supplierName: "田中農園", standardPrice: 1500 },
  { productId: "P007", supplierId: "S009", supplierName: "野菜卸センター", standardPrice: 1480 },
  { productId: "P007", supplierId: "S010", supplierName: "北海道物産", standardPrice: 1450 },
  { productId: "P008", supplierId: "S007", supplierName: "田中農園", standardPrice: 1200 },
  { productId: "P008", supplierId: "S009", supplierName: "野菜卸センター", standardPrice: 1180 },
  { productId: "P008", supplierId: "S010", supplierName: "北海道物産", standardPrice: 1150 },
];

export default function Sample() {
  const [selectedProductId, setSelectedProductId] = useState("");
  const [selectedSupplierId, setSelectedSupplierId] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  // 選択された商品情報を取得
  const selectedProduct = productMaster.find(
    (p) => p.productId === selectedProductId
  );

  // 選択された商品に対応する仕入先候補を取得
  const availableSuppliers = priceMaster.filter(
    (pm) => pm.productId === selectedProductId
  );

  // 商品選択時の処理（MUI Select のイベント）
  const handleProductChange = (e: SelectChangeEvent) => {
    const productId = e.target.value as string;
    setSelectedProductId(productId);
    setSelectedSupplierId("");
    setUnitPrice("");
  };

  // 仕入先選択時の処理
  const handleSupplierChange = (e: SelectChangeEvent) => {
    const supplierId = e.target.value as string;
    setSelectedSupplierId(supplierId);
    const priceInfo = priceMaster.find(
      (pm) => pm.productId === selectedProductId && pm.supplierId === supplierId
    );
    if (priceInfo) {
      setUnitPrice(priceInfo.standardPrice.toString());
    }
  };

  const handleRegister = () => {
    // 登録処理
    console.log({
      productId: selectedProductId,
      productName: selectedProduct?.productName,
      supplierId: selectedSupplierId,
      unitPrice,
      quantity,
      unitsPerPackage: selectedProduct?.unitsPerPackage,
    });
    alert("仕入れ情報を登録しました");
    // フォームをリセット
    setSelectedProductId("");
    setSelectedSupplierId("");
    setUnitPrice("");
    setQuantity("");
  };

  return (
    <div className="size-full flex items-center justify-center bg-gray-50" style={{ paddingLeft: '3%', paddingRight: '5%' }}>
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8">
        <h1 className="mb-10">仕入れ登録</h1>

        {/* インプットエリア */}
        <div className="mb-16 px-6">
          <Box sx={{ my: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 128, textAlign: 'right' }}>
              <Typography>商品名</Typography>
            </Box>
            <FormControl sx={{ flex: 1 }}>
              <InputLabel id="productName-label">商品を選択</InputLabel>
              <Select
                labelId="productName-label"
                id="productName"
                value={selectedProductId}
                label="商品を選択"
                onChange={handleProductChange}
              >
                {productMaster.map((product) => (
                  <MenuItem key={product.productId} value={product.productId}>
                    {product.productName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ my: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 128, textAlign: 'right' }}>
              <Typography>仕入れ先</Typography>
            </Box>
            <FormControl sx={{ flex: 1 }} disabled={!selectedProductId}>
              <InputLabel id="supplier-label">仕入れ先を選択</InputLabel>
              <Select
                labelId="supplier-label"
                id="supplier"
                value={selectedSupplierId}
                label="仕入れ先を選択"
                onChange={handleSupplierChange}
              >
                {availableSuppliers.map((supplier) => (
                  <MenuItem key={supplier.supplierId} value={supplier.supplierId}>
                    {supplier.supplierName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ my: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 128, textAlign: 'right' }}>
              <Typography>仕入れ単価</Typography>
            </Box>
            <TextField
              id="unitPrice"
              type="number"
              value={unitPrice}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUnitPrice(e.target.value)}
              placeholder="単価を入力"
              sx={{ flex: 1 }}
              disabled={!selectedSupplierId}
            />
          </Box>

          <Box sx={{ my: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 128, textAlign: 'right' }}>
              <Typography>個数</Typography>
            </Box>
            <TextField
              id="quantity"
              type="number"
              value={quantity}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuantity(e.target.value)}
              placeholder="個数を入力"
              sx={{ flex: 1 }}
            />
          </Box>

          <Box sx={{ my: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 128, textAlign: 'right' }}>
              <Typography>入数</Typography>
            </Box>
            <Box sx={{ flex: 1, px: 1.5, py: 1, bgcolor: '#f5f5f5', borderRadius: 1, color: 'text.secondary', border: '1px solid rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', height: 40 }}>
              {selectedProduct ? `${selectedProduct.unitsPerPackage}` : '—'}
            </Box>
          </Box>
        </div>

        {/* アクションエリア */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 3 }}>
          <MuiButton variant="contained" onClick={handleRegister}>登録</MuiButton>
        </Box>
      </div>
    </div>
  );
}