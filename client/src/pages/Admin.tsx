import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";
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
          <TabsList className="grid w-full grid-cols-5 lg:w-auto" data-testid="tabs-admin">
            <TabsTrigger value="settings" data-testid="tab-settings">Настройки</TabsTrigger>
            <TabsTrigger value="products" data-testid="tab-products">Товары</TabsTrigger>
            <TabsTrigger value="brands" data-testid="tab-brands">Бренды</TabsTrigger>
            <TabsTrigger value="categories" data-testid="tab-categories">Категории</TabsTrigger>
            <TabsTrigger value="vehicle-types" data-testid="tab-vehicle-types">Типы ТС</TabsTrigger>
          </TabsList>

          <TabsContent value="settings">
            <SettingsTab />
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

function ProductsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Управление товарами</CardTitle>
        <CardDescription>Добавление, редактирование и удаление товаров</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">В разработке...</p>
      </CardContent>
    </Card>
  );
}

function BrandsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Управление брендами</CardTitle>
        <CardDescription>Добавление, редактирование и удаление брендов</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">В разработке...</p>
      </CardContent>
    </Card>
  );
}

function CategoriesTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Управление категориями</CardTitle>
        <CardDescription>Добавление, редактирование и удаление категорий</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">В разработке...</p>
      </CardContent>
    </Card>
  );
}

function VehicleTypesTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Управление типами транспорта</CardTitle>
        <CardDescription>Добавление, редактирование и удаление типов транспорта</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">В разработке...</p>
      </CardContent>
    </Card>
  );
}
