'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useCollection } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Order } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import AdminGuard from '../admin-guard';

export default function AdminOrdersPage() {
  const { data: allOrders, isLoading: isLoadingAll } = useCollection<Order>(db => collection(db, 'orders'));

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Livrée':
        return 'default';
      case 'En attente':
        return 'secondary';
      case 'Expédiée':
        return 'outline';
      case 'Annulée':
        return 'destructive';
      default:
        return 'default';
    }
  };

  const renderOrderRows = (orders: Order[] | null, isLoading: boolean) => {
    if (isLoading) {
      return Array.from({ length: 5 }).map((_, i) => (
        <TableRow key={i}>
          <TableCell><Skeleton className="h-5 w-20" /></TableCell>
          <TableCell><Skeleton className="h-5 w-24" /></TableCell>
          <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
          <TableCell><Skeleton className="h-5 w-24" /></TableCell>
          <TableCell className="text-right"><Skeleton className="h-5 w-16" /></TableCell>
        </TableRow>
      ));
    }

    if (!orders || orders.length === 0) {
      return <TableRow><TableCell colSpan={5} className="text-center">Aucune commande à afficher.</TableCell></TableRow>;
    }

    return orders.map((order) => (
      <TableRow key={order.id}>
        <TableCell className="font-medium">{order.id}</TableCell>
        <TableCell>{order.customerName}</TableCell>
        <TableCell>
          <Badge variant={getStatusVariant(order.status) as any}>{order.status}</Badge>
        </TableCell>
        <TableCell>{order.date}</TableCell>
        <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
      </TableRow>
    ));
  }

  return (
    <AdminGuard>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <main className="flex flex-col flex-1 gap-4 p-4 md:gap-8 md:p-8">
           <h1 className="font-semibold text-lg md:text-2xl">Commandes</h1>
          <Tabs defaultValue="all">
            <div className="flex items-center">
              <TabsList>
                <TabsTrigger value="all">Toutes</TabsTrigger>
                <TabsTrigger value="pending">En attente</TabsTrigger>
                <TabsTrigger value="shipped">Expédiées</TabsTrigger>
                <TabsTrigger value="delivered">Livrées</TabsTrigger>
                <TabsTrigger value="canceled" className="hidden sm:flex">
                  Annulées
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="all">
              <Card>
                <CardHeader>
                  <CardTitle>Commandes</CardTitle>
                  <CardDescription>
                    La liste de toutes les commandes de votre boutique.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Commande</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Montant</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {renderOrderRows(allOrders, isLoadingAll)}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
             {/* Other tabs would be implemented similarly, filtering allOrders */}
          </Tabs>
        </main>
      </div>
    </AdminGuard>
  );
}
