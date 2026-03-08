import { useDispatch, useSelector } from 'react-redux'
import { 
  setCategoryFilter, 
  setInStockOnly,
  selectFilteredProducts 
} from '../store/slices/productsSlice'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select'
import { Switch } from '../components/ui/switch'
import { Label } from '../components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'

const CATEGORIES = ['all', 'electronics', 'furniture', 'books', 'appliances', 'accessories']

export function ProductsFilter() {
  const dispatch = useDispatch()
  const categoryFilter = useSelector((state) => state.products.categoryFilter)
  const inStockOnly = useSelector((state) => state.products.inStockOnly)
  const filteredProducts = useSelector(selectFilteredProducts)

  const handleCategoryChange = (value) => {
    dispatch(setCategoryFilter(value))
  }

  const handleStockToggle = (checked) => {
    dispatch(setInStockOnly(checked))
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="category-select" className="mb-2 block">
            Category
          </Label>
          <Select value={categoryFilter} onValueChange={handleCategoryChange}>
            <SelectTrigger id="category-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((category) => (
                <SelectItem key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Switch id="in-stock" checked={inStockOnly} onCheckedChange={handleStockToggle} />
          <Label htmlFor="in-stock">In Stock Only</Label>
        </div>

        <p className="text-sm text-gray-600">
          Showing {filteredProducts.length} product(s)
        </p>
      </CardContent>
    </Card>
  )
}
