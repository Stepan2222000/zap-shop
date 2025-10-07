import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Plus, Edit, Trash2, Save, X, Database, RefreshCw } from "lucide-react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertProductSchema, type InsertProduct } from "@shared/schema";
import type { Brand, Category, VehicleType, Product, SiteSetting } from "@shared/schema";

export default function Admin() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("settings");

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Панель администратора</h1>
          <p className="text-gray-600">Управление товарами, брендами и настройками сайта</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-auto" data-testid="tabs-admin">
            <TabsTrigger value="settings" data-testid="tab-settings">Настройки</TabsTrigger>
            <TabsTrigger value="sync" data-testid="tab-sync">Синхронизация</TabsTrigger>
            <TabsTrigger value="products" data-testid="tab-products">Товары</TabsTrigger>
            <TabsTrigger value="brands" data-testid="tab-brands">Бренды</TabsTrigger>
            <TabsTrigger value="categories" data-testid="tab-categories">Категории</TabsTrigger>
            <TabsTrigger value="vehicle-types" data-testid="tab-vehicle-types">Типы ТС</TabsTrigger>
          </TabsList>

          <TabsContent value="settings">
            <SettingsTab />
          </TabsContent>

          <TabsContent value="sync">
            <SyncTab />
          </TabsContent>

          <TabsContent value="products">
            <ProductsTab />
          </TabsContent>

          <TabsContent value="brands">
            <BrandsTab />
          </TabsContent>

          <TabsContent value="categories">
            <CategoriesTab />
          </TabsContent>

          <TabsContent value="vehicle-types">
            <VehicleTypesTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function SettingsTab() {
  const { toast } = useToast();
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [newSetting, setNewSetting] = useState({ key: "", value: "", description: "" });

  const { data: settings = [], isLoading } = useQuery<SiteSetting[]>({
    queryKey: ["/api/settings"],
  });

  const saveMutation = useMutation({
    mutationFn: async (data: { key: string; value: string; description?: string }) => {
      return await apiRequest("POST", "/api/settings", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({ title: "Настройка сохранена" });
      setEditingKey(null);
      setNewSetting({ key: "", value: "", description: "" });
    },
    onError: () => {
      toast({ title: "Ошибка сохранения", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (key: string) => {
      return await apiRequest("DELETE", `/api/settings/${key}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({ title: "Настройка удалена" });
    },
  });

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Добавить настройку</CardTitle>
          <CardDescription>
            Создайте новую настройку сайта (телефон, email, адрес и т.д.)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="new-key">Ключ</Label>
              <Input
                id="new-key"
                data-testid="input-setting-key"
                placeholder="phone, email, address..."
                value={newSetting.key}
                onChange={(e) => setNewSetting({ ...newSetting, key: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-value">Значение</Label>
              <Input
                id="new-value"
                data-testid="input-setting-value"
                placeholder="+7 999 123-45-67"
                value={newSetting.value}
                onChange={(e) => setNewSetting({ ...newSetting, value: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-description">Описание</Label>
              <Input
                id="new-description"
                data-testid="input-setting-description"
                placeholder="Телефон службы поддержки"
                value={newSetting.description}
                onChange={(e) => setNewSetting({ ...newSetting, description: e.target.value })}
              />
            </div>
          </div>
          <Button
            data-testid="button-add-setting"
            onClick={() => saveMutation.mutate(newSetting)}
            disabled={!newSetting.key || !newSetting.value || saveMutation.isPending}
          >
            <Plus className="w-4 h-4 mr-2" />
            Добавить настройку
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Текущие настройки</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {settings.map((setting) => (
              <SettingItem
                key={setting.key}
                setting={setting}
                isEditing={editingKey === setting.key}
                onEdit={() => setEditingKey(setting.key)}
                onCancel={() => setEditingKey(null)}
                onSave={(data) => saveMutation.mutate(data)}
                onDelete={() => deleteMutation.mutate(setting.key)}
                isSaving={saveMutation.isPending}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SettingItem({
  setting,
  isEditing,
  onEdit,
  onCancel,
  onSave,
  onDelete,
  isSaving,
}: {
  setting: SiteSetting;
  isEditing: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSave: (data: { key: string; value: string; description?: string }) => void;
  onDelete: () => void;
  isSaving: boolean;
}) {
  const [editValue, setEditValue] = useState(setting.value);
  const [editDescription, setEditDescription] = useState(setting.description || "");

  if (isEditing) {
    return (
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="space-y-2">
            <Label>Ключ</Label>
            <Input value={setting.key} disabled />
          </div>
          <div className="space-y-2">
            <Label>Значение</Label>
            <Input
              data-testid={`input-edit-value-${setting.key}`}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Описание</Label>
            <Input
              data-testid={`input-edit-description-${setting.key}`}
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button
              data-testid={`button-save-${setting.key}`}
              onClick={() =>
                onSave({ key: setting.key, value: editValue, description: editDescription })
              }
              disabled={isSaving}
            >
              <Save className="w-4 h-4 mr-2" />
              Сохранить
            </Button>
            <Button variant="outline" onClick={onCancel} data-testid={`button-cancel-${setting.key}`}>
              <X className="w-4 h-4 mr-2" />
              Отмена
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="font-mono text-sm text-blue-600 mb-1">{setting.key}</div>
            <div className="font-medium text-lg mb-1">{setting.value}</div>
            {setting.description && (
              <div className="text-sm text-gray-600">{setting.description}</div>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onEdit} data-testid={`button-edit-${setting.key}`}>
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onDelete}
              data-testid={`button-delete-${setting.key}`}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SyncTab() {
  const { toast } = useToast();
  const [dbConfig, setDbConfig] = useState({
    host: "",
    port: "",
    database: "",
    user: "",
    password: ""
  });
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState<any>(null);

  const { data: settings = [] } = useQuery<SiteSetting[]>({
    queryKey: ["/api/settings"],
  });

  const hostSetting = settings.find(s => s.key === "external_db_host");
  const portSetting = settings.find(s => s.key === "external_db_port");
  const databaseSetting = settings.find(s => s.key === "external_db_database");
  const userSetting = settings.find(s => s.key === "external_db_user");
  const passwordSetting = settings.find(s => s.key === "external_db_password");

  const saveSettingMutation = useMutation({
    mutationFn: async (data: { key: string; value: string; description: string }) => {
      return await apiRequest("POST", "/api/settings", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
    },
  });

  const handleSaveConnection = async () => {
    try {
      await Promise.all([
        saveSettingMutation.mutateAsync({
          key: "external_db_host",
          value: dbConfig.host || hostSetting?.value || "81.30.105.134",
          description: "Хост внешней БД для синхронизации"
        }),
        saveSettingMutation.mutateAsync({
          key: "external_db_port",
          value: dbConfig.port || portSetting?.value || "5403",
          description: "Порт внешней БД"
        }),
        saveSettingMutation.mutateAsync({
          key: "external_db_database",
          value: dbConfig.database || databaseSetting?.value || "parts_admin",
          description: "Название внешней БД"
        }),
        saveSettingMutation.mutateAsync({
          key: "external_db_user",
          value: dbConfig.user || userSetting?.value || "admin",
          description: "Пользователь внешней БД"
        }),
        saveSettingMutation.mutateAsync({
          key: "external_db_password",
          value: dbConfig.password || passwordSetting?.value || "",
          description: "Пароль внешней БД"
        }),
      ]);
      toast({ title: "Настройки подключения сохранены" });
      setDbConfig({ host: "", port: "", database: "", user: "", password: "" });
    } catch (error) {
      toast({ title: "Ошибка сохранения", variant: "destructive" });
    }
  };

  const testConnectionMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/sync/test-connection", {});
    },
    onSuccess: (data: any) => {
      toast({ 
        title: "Подключение успешно", 
        description: data.message || "База данных доступна" 
      });
    },
    onError: (error: any) => {
      toast({ 
        title: "Ошибка подключения", 
        description: error.message || "Не удалось подключиться к БД",
        variant: "destructive" 
      });
    },
  });

  const syncProductsMutation = useMutation({
    mutationFn: async () => {
      setIsSyncing(true);
      setSyncResult(null);
      return await apiRequest("POST", "/api/sync/products", {});
    },
    onSuccess: (data: any) => {
      setIsSyncing(false);
      setSyncResult(data);
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/brands"] });
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/vehicle-types"] });
      toast({ 
        title: "Синхронизация завершена", 
        description: `Создано: ${data.productsCreated || 0}, Обновлено: ${data.productsUpdated || 0}` 
      });
    },
    onError: (error: any) => {
      setIsSyncing(false);
      toast({ 
        title: "Ошибка синхронизации", 
        description: error.message || "Не удалось синхронизировать товары",
        variant: "destructive" 
      });
    },
  });

  const hasConnection = hostSetting && portSetting && databaseSetting && userSetting && passwordSetting;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="w-6 h-6 text-primary" />
            <div>
              <CardTitle>Подключение к внешней базе данных</CardTitle>
              <CardDescription>
                Настройте подключение к внешней PostgreSQL базе данных для синхронизации товаров
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="db-host">Хост</Label>
              <Input
                id="db-host"
                data-testid="input-db-host"
                placeholder={hostSetting?.value || "81.30.105.134"}
                value={dbConfig.host}
                onChange={(e) => setDbConfig(prev => ({ ...prev, host: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="db-port">Порт</Label>
              <Input
                id="db-port"
                data-testid="input-db-port"
                placeholder={portSetting?.value || "5403"}
                value={dbConfig.port}
                onChange={(e) => setDbConfig(prev => ({ ...prev, port: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="db-database">База данных</Label>
            <Input
              id="db-database"
              data-testid="input-db-database"
              placeholder={databaseSetting?.value || "parts_admin"}
              value={dbConfig.database}
              onChange={(e) => setDbConfig(prev => ({ ...prev, database: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="db-user">Пользователь</Label>
              <Input
                id="db-user"
                data-testid="input-db-user"
                placeholder={userSetting?.value || "admin"}
                value={dbConfig.user}
                onChange={(e) => setDbConfig(prev => ({ ...prev, user: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="db-password">Пароль</Label>
              <Input
                id="db-password"
                data-testid="input-db-password"
                type="password"
                placeholder="••••••••"
                value={dbConfig.password}
                onChange={(e) => setDbConfig(prev => ({ ...prev, password: e.target.value }))}
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button 
              onClick={handleSaveConnection}
              disabled={saveSettingMutation.isPending}
              data-testid="button-save-connection"
            >
              <Save className="w-4 h-4 mr-2" />
              {saveSettingMutation.isPending ? "Сохранение..." : "Сохранить настройки"}
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => testConnectionMutation.mutate()}
              disabled={!hasConnection || testConnectionMutation.isPending}
              data-testid="button-test-connection"
            >
              <Database className="w-4 h-4 mr-2" />
              {testConnectionMutation.isPending ? "Проверка..." : "Проверить подключение"}
            </Button>
          </div>

          {hasConnection && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm text-green-800">
                <strong>Текущее подключение:</strong> {userSetting?.value}@{hostSetting?.value}:{portSetting?.value}/{databaseSetting?.value}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <RefreshCw className="w-6 h-6 text-primary" />
            <div>
              <CardTitle>Синхронизация товаров</CardTitle>
              <CardDescription>
                Импортируйте товары из внешней базы данных в каталог сайта
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
            <h4 className="font-semibold text-blue-900">Требования к структуре внешней БД:</h4>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Таблица <code className="bg-blue-100 px-1">smart</code> с полями:</li>
              <li className="ml-6">• <code>smart</code> (varchar) - уникальный идентификатор</li>
              <li className="ml-6">• <code>наименование</code> (varchar) - название запчасти</li>
              <li className="ml-6">• <code>бренд</code> (varchar) - бренды через запятую</li>
              <li className="ml-6">• <code>артикул</code> (varchar) - артикулы через запятую</li>
              <li className="ml-6">• <code>тип_транспорта</code> (varchar, опционально)</li>
              <li className="ml-6">• <code>область_применения</code> (varchar, опционально)</li>
              <li>Один smart артикул = одна карточка товара</li>
              <li>Цены управляются в админке (не берутся из внешней БД)</li>
            </ul>
          </div>

          <Button 
            onClick={() => syncProductsMutation.mutate()}
            disabled={!hasConnection || isSyncing}
            className="w-full"
            size="lg"
            data-testid="button-sync-products"
          >
            <RefreshCw className={`w-5 h-5 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncing ? "Синхронизация..." : "Начать синхронизацию"}
          </Button>

          {syncResult && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
              <h4 className="font-semibold text-green-900">Результаты синхронизации:</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-green-800">
                  <span className="font-medium">Товаров:</span> {syncResult.productsImported || 0}
                </div>
                <div className="text-green-800">
                  <span className="font-medium">Брендов:</span> {syncResult.brandsImported || 0}
                </div>
                <div className="text-green-800">
                  <span className="font-medium">Категорий:</span> {syncResult.categoriesImported || 0}
                </div>
                <div className="text-green-800">
                  <span className="font-medium">Типов ТС:</span> {syncResult.vehicleTypesImported || 0}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ProductsTab() {
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const { data: productsData, isLoading: productsLoading } = useQuery<{products: Product[], total: number}>({
    queryKey: ["/api/products"],
  });
  
  const products = productsData?.products || [];

  const { data: brands = [] } = useQuery<Brand[]>({
    queryKey: ["/api/brands"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: vehicleTypes = [] } = useQuery<VehicleType[]>({
    queryKey: ["/api/vehicle-types"],
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("DELETE", `/api/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: "Товар удален" });
    },
    onError: () => {
      toast({ title: "Ошибка удаления", variant: "destructive" });
    },
  });

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  if (productsLoading) {
    return <div>Загрузка...</div>;
  }

  if (showForm) {
    return (
      <ProductForm
        product={editingProduct}
        brands={brands}
        categories={categories}
        vehicleTypes={vehicleTypes}
        onClose={handleCloseForm}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Управление товарами</CardTitle>
              <CardDescription>Добавление, редактирование и удаление товаров</CardDescription>
            </div>
            <Button onClick={() => setShowForm(true)} data-testid="button-add-product">
              <Plus className="w-4 h-4 mr-2" />
              Добавить товар
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {products.length === 0 ? (
              <p className="text-gray-600">Нет товаров. Добавьте первый товар.</p>
            ) : (
              products.map((product) => (
                <Card key={product.id} data-testid={`product-item-${product.id}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="font-semibold text-lg mb-2">{product.name}</div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>Артикулы: {Array.isArray(product.sku) ? product.sku.join(", ") : product.sku}</div>
                          <div>Цена: {product.priceCurrentRub} ₽</div>
                          {product.inStock ? (
                            <div className="text-green-600">В наличии ({product.quantityAvailable} шт.)</div>
                          ) : (
                            <div className="text-red-600">Нет в наличии</div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(product)}
                          data-testid={`button-edit-product-${product.id}`}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteMutation.mutate(product.id)}
                          data-testid={`button-delete-product-${product.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ProductForm({
  product,
  brands,
  categories,
  vehicleTypes,
  onClose,
}: {
  product?: Product | null;
  brands: Brand[];
  categories: Category[];
  vehicleTypes: VehicleType[];
  onClose: () => void;
}) {
  const { toast } = useToast();

  const form = useForm<InsertProduct>({
    resolver: zodResolver(insertProductSchema),
    defaultValues: product
      ? {
          ...product,
          sku: Array.isArray(product.sku) ? product.sku : [product.sku],
          priceCurrentRub: String(product.priceCurrentRub),
          priceOldRub: product.priceOldRub ? String(product.priceOldRub) : undefined,
          rating: product.rating ? String(product.rating) : undefined,
          images: product.images || [],
        }
      : {
          name: "",
          slug: "",
          brandId: brands[0]?.id || 0,
          sku: [""],
          descriptionShort: "",
          priceCurrentRub: "0",
          priceOldRub: undefined,
          inStock: true,
          quantityAvailable: 0,
          categoryId: categories[0]?.id,
          vehicleTypeId: vehicleTypes[0]?.id,
          images: [],
          dealType: undefined,
          rating: undefined,
        },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    // @ts-ignore - useFieldArray type inference issue with array schema
    name: "sku",
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertProduct) => {
      return await apiRequest("POST", "/api/products", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: "Товар создан" });
      onClose();
    },
    onError: () => {
      toast({ title: "Ошибка создания", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: InsertProduct) => {
      return await apiRequest("PATCH", `/api/products/${product?.id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: "Товар обновлен" });
      onClose();
    },
    onError: () => {
      toast({ title: "Ошибка обновления", variant: "destructive" });
    },
  });

  const onSubmit = (data: InsertProduct) => {
    if (product) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{product ? "Редактировать товар" : "Добавить товар"}</CardTitle>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel-product">
            <X className="w-4 h-4 mr-2" />
            Отмена
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Название товара</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-product-name" placeholder="Масляный фильтр Yamaha..." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="slug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Slug (URL)</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-product-slug" placeholder="yamaha-oil-filter..." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="brandId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Бренд</FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(Number(value))}
                      value={String(field.value)}
                    >
                      <FormControl>
                        <SelectTrigger data-testid="select-brand">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {brands.map((brand) => (
                          <SelectItem key={brand.id} value={String(brand.id)}>
                            {brand.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Категория</FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(value ? Number(value) : undefined)}
                      value={field.value ? String(field.value) : undefined}
                    >
                      <FormControl>
                        <SelectTrigger data-testid="select-category">
                          <SelectValue placeholder="Выберите категорию" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={String(category.id)}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="vehicleTypeId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Тип техники</FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(value ? Number(value) : undefined)}
                      value={field.value ? String(field.value) : undefined}
                    >
                      <FormControl>
                        <SelectTrigger data-testid="select-vehicle-type">
                          <SelectValue placeholder="Выберите тип" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {vehicleTypes.map((type) => (
                          <SelectItem key={type.id} value={String(type.id)}>
                            {type.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="priceCurrentRub"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Цена (₽)</FormLabel>
                    <FormControl>
                      <Input {...field} type="number" data-testid="input-price-current" placeholder="1250" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="priceOldRub"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Старая цена (₽)</FormLabel>
                    <FormControl>
                      <Input {...field} type="number" data-testid="input-price-old" placeholder="1500" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="inStock"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-2 space-y-0 pt-8">
                    <FormControl>
                      <input
                        type="checkbox"
                        checked={!!field.value}
                        onChange={field.onChange}
                        data-testid="checkbox-in-stock"
                        className="w-4 h-4"
                      />
                    </FormControl>
                    <FormLabel className="!mt-0">В наличии</FormLabel>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="quantityAvailable"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Количество</FormLabel>
                    <FormControl>
                      <Input {...field} type="number" data-testid="input-quantity" placeholder="10" value={field.value || 0} onChange={(e) => field.onChange(Number(e.target.value))} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Артикулы (OEM/SKU)</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => append("")}
                  data-testid="button-add-sku"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Добавить артикул
                </Button>
              </div>
              <div className="space-y-3">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <FormField
                      control={form.control}
                      name={`sku.${index}`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormControl>
                            <Input
                              {...field}
                              data-testid={`input-sku-${index}`}
                              placeholder="278003041, 45022-K01..."
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => remove(index)}
                        data-testid={`button-remove-sku-${index}`}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <FormField
              control={form.control}
              name="descriptionShort"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Краткое описание</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      value={field.value || ""}
                      data-testid="textarea-description"
                      placeholder="Оригинальный масляный фильтр для двигателя..."
                      rows={3}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-4">
              <Button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                data-testid="button-submit-product"
              >
                <Save className="w-4 h-4 mr-2" />
                {product ? "Сохранить изменения" : "Создать товар"}
              </Button>
              <Button type="button" variant="outline" onClick={onClose}>
                Отмена
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function BrandsTab() {
  const { toast } = useToast();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newBrand, setNewBrand] = useState({ name: "", slug: "" });

  const { data: brands = [], isLoading } = useQuery<Brand[]>({
    queryKey: ["/api/brands"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: { name: string; slug: string }) => {
      return await apiRequest("POST", "/api/brands", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/brands"] });
      toast({ title: "Бренд добавлен" });
      setNewBrand({ name: "", slug: "" });
    },
    onError: () => {
      toast({ title: "Ошибка добавления", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: { name: string; slug: string } }) => {
      return await apiRequest("PATCH", `/api/brands/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/brands"] });
      toast({ title: "Бренд обновлен" });
      setEditingId(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("DELETE", `/api/brands/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/brands"] });
      toast({ title: "Бренд удален" });
    },
  });

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Добавить бренд</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Название</Label>
              <Input
                data-testid="input-brand-name"
                placeholder="Yamaha, Honda..."
                value={newBrand.name}
                onChange={(e) => setNewBrand({ ...newBrand, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Slug</Label>
              <Input
                data-testid="input-brand-slug"
                placeholder="yamaha, honda..."
                value={newBrand.slug}
                onChange={(e) => setNewBrand({ ...newBrand, slug: e.target.value })}
              />
            </div>
          </div>
          <Button
            data-testid="button-add-brand"
            onClick={() => createMutation.mutate(newBrand)}
            disabled={!newBrand.name || !newBrand.slug || createMutation.isPending}
          >
            <Plus className="w-4 h-4 mr-2" />
            Добавить бренд
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Список брендов</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {brands.map((brand) => (
              <BrandItem
                key={brand.id}
                brand={brand}
                isEditing={editingId === brand.id}
                onEdit={() => setEditingId(brand.id)}
                onCancel={() => setEditingId(null)}
                onSave={(data) => updateMutation.mutate({ id: brand.id, data })}
                onDelete={() => deleteMutation.mutate(brand.id)}
                isSaving={updateMutation.isPending}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function BrandItem({
  brand,
  isEditing,
  onEdit,
  onCancel,
  onSave,
  onDelete,
  isSaving,
}: {
  brand: Brand;
  isEditing: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSave: (data: { name: string; slug: string }) => void;
  onDelete: () => void;
  isSaving: boolean;
}) {
  const [editName, setEditName] = useState(brand.name);
  const [editSlug, setEditSlug] = useState(brand.slug);

  if (isEditing) {
    return (
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Название</Label>
              <Input
                data-testid={`input-edit-name-${brand.id}`}
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Slug</Label>
              <Input
                data-testid={`input-edit-slug-${brand.id}`}
                value={editSlug}
                onChange={(e) => setEditSlug(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              data-testid={`button-save-${brand.id}`}
              onClick={() => onSave({ name: editName, slug: editSlug })}
              disabled={isSaving}
            >
              <Save className="w-4 h-4 mr-2" />
              Сохранить
            </Button>
            <Button variant="outline" onClick={onCancel} data-testid={`button-cancel-${brand.id}`}>
              <X className="w-4 h-4 mr-2" />
              Отмена
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="font-bold text-lg mb-1">{brand.name}</div>
            <div className="text-sm text-gray-600 mb-1">Slug: {brand.slug}</div>
            <div className="text-sm text-gray-500">Товаров: {brand.productCount || 0}</div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onEdit} data-testid={`button-edit-${brand.id}`}>
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onDelete}
              data-testid={`button-delete-${brand.id}`}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CategoriesTab() {
  const { toast } = useToast();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newCategory, setNewCategory] = useState({ name: "", slug: "" });

  const { data: categories = [], isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: { name: string; slug: string }) => {
      return await apiRequest("POST", "/api/categories", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Категория добавлена" });
      setNewCategory({ name: "", slug: "" });
    },
    onError: () => {
      toast({ title: "Ошибка добавления", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: { name: string; slug: string } }) => {
      return await apiRequest("PATCH", `/api/categories/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Категория обновлена" });
      setEditingId(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("DELETE", `/api/categories/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Категория удалена" });
    },
  });

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Добавить категорию</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Название</Label>
              <Input
                data-testid="input-category-name"
                placeholder="Фильтры, Масла..."
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Slug</Label>
              <Input
                data-testid="input-category-slug"
                placeholder="filters, oils..."
                value={newCategory.slug}
                onChange={(e) => setNewCategory({ ...newCategory, slug: e.target.value })}
              />
            </div>
          </div>
          <Button
            data-testid="button-add-category"
            onClick={() => createMutation.mutate(newCategory)}
            disabled={!newCategory.name || !newCategory.slug || createMutation.isPending}
          >
            <Plus className="w-4 h-4 mr-2" />
            Добавить категорию
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Список категорий</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {categories.map((category) => (
              <SimpleItem
                key={category.id}
                item={category}
                isEditing={editingId === category.id}
                onEdit={() => setEditingId(category.id)}
                onCancel={() => setEditingId(null)}
                onSave={(data) => updateMutation.mutate({ id: category.id, data })}
                onDelete={() => deleteMutation.mutate(category.id)}
                isSaving={updateMutation.isPending}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function VehicleTypesTab() {
  const { toast } = useToast();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newType, setNewType] = useState({ name: "", slug: "" });

  const { data: vehicleTypes = [], isLoading } = useQuery<VehicleType[]>({
    queryKey: ["/api/vehicle-types"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: { name: string; slug: string }) => {
      return await apiRequest("POST", "/api/vehicle-types", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/vehicle-types"] });
      toast({ title: "Тип транспорта добавлен" });
      setNewType({ name: "", slug: "" });
    },
    onError: () => {
      toast({ title: "Ошибка добавления", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: { name: string; slug: string } }) => {
      return await apiRequest("PATCH", `/api/vehicle-types/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/vehicle-types"] });
      toast({ title: "Тип транспорта обновлен" });
      setEditingId(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("DELETE", `/api/vehicle-types/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/vehicle-types"] });
      toast({ title: "Тип транспорта удален" });
    },
  });

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Добавить тип транспорта</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Название</Label>
              <Input
                data-testid="input-vehicle-type-name"
                placeholder="Мотоциклы, ATV..."
                value={newType.name}
                onChange={(e) => setNewType({ ...newType, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Slug</Label>
              <Input
                data-testid="input-vehicle-type-slug"
                placeholder="motorcycles, atv..."
                value={newType.slug}
                onChange={(e) => setNewType({ ...newType, slug: e.target.value })}
              />
            </div>
          </div>
          <Button
            data-testid="button-add-vehicle-type"
            onClick={() => createMutation.mutate(newType)}
            disabled={!newType.name || !newType.slug || createMutation.isPending}
          >
            <Plus className="w-4 h-4 mr-2" />
            Добавить тип транспорта
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Список типов транспорта</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {vehicleTypes.map((type) => (
              <SimpleItem
                key={type.id}
                item={type}
                isEditing={editingId === type.id}
                onEdit={() => setEditingId(type.id)}
                onCancel={() => setEditingId(null)}
                onSave={(data) => updateMutation.mutate({ id: type.id, data })}
                onDelete={() => deleteMutation.mutate(type.id)}
                isSaving={updateMutation.isPending}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SimpleItem({
  item,
  isEditing,
  onEdit,
  onCancel,
  onSave,
  onDelete,
  isSaving,
}: {
  item: { id: number; name: string; slug: string };
  isEditing: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSave: (data: { name: string; slug: string }) => void;
  onDelete: () => void;
  isSaving: boolean;
}) {
  const [editName, setEditName] = useState(item.name);
  const [editSlug, setEditSlug] = useState(item.slug);

  if (isEditing) {
    return (
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Название</Label>
              <Input
                data-testid={`input-edit-name-${item.id}`}
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Slug</Label>
              <Input
                data-testid={`input-edit-slug-${item.id}`}
                value={editSlug}
                onChange={(e) => setEditSlug(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              data-testid={`button-save-${item.id}`}
              onClick={() => onSave({ name: editName, slug: editSlug })}
              disabled={isSaving}
            >
              <Save className="w-4 h-4 mr-2" />
              Сохранить
            </Button>
            <Button variant="outline" onClick={onCancel} data-testid={`button-cancel-${item.id}`}>
              <X className="w-4 h-4 mr-2" />
              Отмена
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="font-bold text-lg mb-1">{item.name}</div>
            <div className="text-sm text-gray-600">Slug: {item.slug}</div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onEdit} data-testid={`button-edit-${item.id}`}>
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onDelete}
              data-testid={`button-delete-${item.id}`}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
