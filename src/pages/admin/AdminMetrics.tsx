import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, Coins, Share2, Heart, Gift, TrendingUp, Clock, UserPlus, MousePointerClick, Smartphone, Calendar, MapPin, Eye, UserCheck, Search } from "lucide-react";
import AffiliateMetricsSection from "@/components/admin/AffiliateMetricsSection";
import LovableStyleMetricsSection from "@/components/admin/LovableStyleMetricsSection";
import PwaMetricsSection from "@/components/admin/PwaMetricsSection";
import GeoMetricsSection from "@/components/admin/GeoMetricsSection";
import GoogleSearchConsoleSection from "@/components/admin/GoogleSearchConsoleSection";
import CompareTodayYesterdaySection from "@/components/admin/CompareTodayYesterdaySection";
import AffiliateClicksDetailedSection from "@/components/admin/AffiliateClicksDetailedSection";
import AdminGuard from "@/components/admin/AdminGuard";
import { Badge as UIBadge } from "@/components/ui/badge";

type PeriodOption = "1" | "yesterday" | "today_vs_yesterday" | "7" | "30" | "90" | "365" | "all";

const PERIOD_OPTIONS: { value: PeriodOption; label: string }[] = [
  { value: "1", label: "Hoje" },
  { value: "yesterday", label: "Ontem" },
  { value: "today_vs_yesterday", label: "Hoje vs Ontem" },
  { value: "7", label: "Últimos 7 dias" },
  { value: "30", label: "Últimos 30 dias" },
  { value: "90", label: "Últimos 90 dias" },
  { value: "365", label: "Último ano" },
  { value: "all", label: "Todo o período" },
];

// São Paulo (UTC-3) day boundaries
function spDayBounds(offsetDays: number) {
  const now = new Date();
  const spNow = new Date(now.getTime() - 3 * 3600 * 1000);
  spNow.setUTCHours(0, 0, 0, 0);
  spNow.setUTCDate(spNow.getUTCDate() + offsetDays);
  const start = new Date(spNow.getTime() + 3 * 3600 * 1000);
  const end = new Date(start.getTime() + 24 * 3600 * 1000);
  return { start: start.toISOString(), end: end.toISOString() };
}


interface MetricsData {
  summary: {
    totalPageViews: number;
    botPageViews?: number;
    uniqueVisitors: number;
    totalUsers: number;
    usersByLevel: {
      colegas: number;
      amigos: number;
      familia: number;
      socios: number;
    };
    totalCoinsEarned: number;
    totalReferrals: number;
    totalProductShares: number;
    totalAppShares: number;
    totalFavorites: number;
    totalRedemptions: number;
  };
  platformClicks: Record<string, number>;
  topSharedProducts: Array<{ count: number; product_id: string }>;
  topFavoriteProducts: Array<{ count: number; product_id: string; product_data: any }>;
  topUsers: Array<{
    user_id: string;
    email: string;
    current_level: string;
    total_coins_earned: number;
    total_referrals_ever: number;
    prizes_redeemed_count: number;
    created_at: string;
    referral_code: string;
  }>;
  oldestUsers: Array<{
    user_id: string;
    email: string;
    current_level: string;
    total_coins_earned: number;
    total_referrals_ever: number;
    created_at: string;
    referral_code: string;
  }>;
  recentTransactions: Array<{
    id: string;
    user_id: string;
    transaction_type: string;
    amount: number;
    product_id: string | null;
    created_at: string;
  }>;
  recentReferrals: Array<{
    id: string;
    referrer_id: string;
    referred_id: string;
    referral_code: string;
    coins_awarded: number;
    created_at: string;
  }>;
  recentRedemptions: Array<{
    id: string;
    user_id: string;
    prize_level: string;
    product_name: string | null;
    status: string;
    created_at: string;
  }>;
}

const AdminMetricsContent = () => {
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [affiliateMetrics, setAffiliateMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [affiliateLoading, setAffiliateLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodOption>("30");

  useEffect(() => {
    // Compare mode handles its own fetch; we still load base metrics for the rest of the page
    fetchMetrics();
    fetchAffiliateMetrics();
  }, [selectedPeriod]);

  const buildBody = () => {
    if (selectedPeriod === "yesterday") {
      return { range: spDayBounds(-1) };
    }
    if (selectedPeriod === "1") {
      return { range: spDayBounds(0) };
    }
    if (selectedPeriod === "today_vs_yesterday") {
      // Show "today" data underneath the comparison cards
      return { range: spDayBounds(0) };
    }
    if (selectedPeriod === "all") return { days: null };
    return { days: parseInt(selectedPeriod) };
  };

  const fetchMetrics = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.functions.invoke("admin-metrics", {
        body: buildBody(),
      });
      if (error) throw error;
      if (!data.success) throw new Error(data.error);
      setMetrics(data.data);
    } catch (err: any) {
      console.error("Error fetching metrics:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchAffiliateMetrics = async () => {
    try {
      setAffiliateLoading(true);
      const { data, error } = await supabase.functions.invoke("affiliate-metrics", {
        body: buildBody(),
      });
      if (error) throw error;
      if (!data.success) throw new Error(data.error);
      setAffiliateMetrics(data.data);
    } catch (err: any) {
      console.error("Error fetching affiliate metrics:", err);
    } finally {
      setAffiliateLoading(false);
    }
  };


  const getPeriodLabel = () => {
    const option = PERIOD_OPTIONS.find(o => o.value === selectedPeriod);
    return option?.label || "Período";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "colegas": return "bg-gray-500";
      case "amigos": return "bg-blue-500";
      case "familia": return "bg-purple-500";
      case "socios": return "bg-yellow-500";
      default: return "bg-gray-400";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
        <div className="text-xl">Carregando métricas...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
        <div className="text-xl text-red-600">Erro: {error}</div>
      </div>
    );
  }

  if (!metrics) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with period selector */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">📊 Métricas do Projeto</h1>
            <p className="text-xs text-gray-500 mt-1">
              <UIBadge variant="secondary" className="mr-2">Tempo real (Supabase)</UIBadge>
              Cliques, page views e visitantes vêm direto do nosso banco — independem do Google Analytics.
              A aba <strong>Google Search</strong> usa a API do Google (latência de 24-48h).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-gray-500" />
            <Select value={selectedPeriod} onValueChange={(value: PeriodOption) => setSelectedPeriod(value)}>
              <SelectTrigger className="w-[220px] bg-black text-white border-black hover:bg-black/90 focus:ring-2 focus:ring-white/30 [&>svg]:text-white [&>span]:text-white">
                <SelectValue placeholder="Selecione o período" className="text-white" />
              </SelectTrigger>
              <SelectContent>
                {PERIOD_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Comparison section — only when in compare mode */}
        {selectedPeriod === "today_vs_yesterday" && (
          <div className="mb-8">
            <CompareTodayYesterdaySection />
          </div>
        )}

        {/* Summary Cards */}

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Visitas</CardTitle>
              <Eye className="h-4 w-4 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{(metrics.summary.totalPageViews || 0).toLocaleString()}</div>
              {(metrics.summary.botPageViews || 0) > 0 && (
                <p className="text-xs text-gray-500 mt-1">
                  + {metrics.summary.botPageViews.toLocaleString()} de robôs (não contadas)
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Visitantes Únicos</CardTitle>
              <UserCheck className="h-4 w-4 text-teal-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{(metrics.summary.uniqueVisitors || 0).toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Usuários</CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.summary.totalUsers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Moedas Totais</CardTitle>
              <Coins className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.summary.totalCoinsEarned.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Indicações</CardTitle>
              <UserPlus className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.summary.totalReferrals}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Resgates</CardTitle>
              <Gift className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.summary.totalRedemptions}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Compartilhamentos (Produtos)</CardTitle>
              <Share2 className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.summary.totalProductShares}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Compartilhamentos (App)</CardTitle>
              <Share2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.summary.totalAppShares}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Favoritos</CardTitle>
              <Heart className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.summary.totalFavorites}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Plataformas</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-sm">
                {Object.entries(metrics.platformClicks)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 3)
                  .map(([platform, clicks]) => (
                    <div key={platform} className="flex justify-between">
                      <span className="capitalize">{platform}</span>
                      <span className="font-semibold">{clicks}</span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Users by Level */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Usuários por Nível</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <Badge className="bg-gray-500">Colegas</Badge>
                <span className="font-bold">{metrics.summary.usersByLevel.colegas}</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-blue-500">Amigos</Badge>
                <span className="font-bold">{metrics.summary.usersByLevel.amigos}</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-purple-500">Família</Badge>
                <span className="font-bold">{metrics.summary.usersByLevel.familia}</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-yellow-500">Sócios</Badge>
                <span className="font-bold">{metrics.summary.usersByLevel.socios}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-10 h-auto">
            <TabsTrigger value="overview" className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              Visão geral
            </TabsTrigger>
            <TabsTrigger value="affiliates" className="flex items-center gap-1">
              <MousePointerClick className="h-3 w-3" />
              Afiliados
            </TabsTrigger>
            <TabsTrigger value="geography" className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              Geografia
            </TabsTrigger>
            <TabsTrigger value="pwa" className="flex items-center gap-1">
              <Smartphone className="h-3 w-3" />
              PWA
            </TabsTrigger>
            <TabsTrigger value="gsc" className="flex items-center gap-1">
              <Search className="h-3 w-3" />
              Google Search
            </TabsTrigger>
            <TabsTrigger value="users">Usuários</TabsTrigger>
            <TabsTrigger value="favorites">Favoritos</TabsTrigger>
            <TabsTrigger value="shares">Compartilhamentos</TabsTrigger>
            <TabsTrigger value="referrals">Indicações</TabsTrigger>
            <TabsTrigger value="redemptions">Resgates</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            {affiliateLoading ? (
              <div className="text-center py-8">Carregando visão geral...</div>
            ) : affiliateMetrics ? (
              <LovableStyleMetricsSection metrics={affiliateMetrics} period={selectedPeriod} />
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Nenhum dado disponível ainda.
              </div>
            )}
          </TabsContent>

          <TabsContent value="affiliates" className="space-y-6">
            {affiliateLoading ? (
              <div className="text-center py-8">Carregando métricas de afiliados...</div>
            ) : affiliateMetrics ? (
              <>
                <AffiliateMetricsSection metrics={affiliateMetrics} />
                <AffiliateClicksDetailedSection metrics={affiliateMetrics} />
              </>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Nenhum dado de afiliados disponível ainda.
              </div>
            )}
          </TabsContent>


          <TabsContent value="geography">
            {affiliateLoading ? (
              <div className="text-center py-8">Carregando métricas geográficas...</div>
            ) : (
              <GeoMetricsSection metrics={affiliateMetrics?.geoMetrics || null} loading={affiliateLoading} />
            )}
          </TabsContent>

          <TabsContent value="pwa">
            <PwaMetricsSection />
          </TabsContent>

          <TabsContent value="gsc">
            <GoogleSearchConsoleSection />
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Usuários Mais Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User ID</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Código</TableHead>
                        <TableHead>Nível</TableHead>
                        <TableHead>Moedas</TableHead>
                        <TableHead>Indicações</TableHead>
                        <TableHead>Resgates</TableHead>
                        <TableHead>Cadastro</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {metrics.topUsers.map((user) => (
                        <TableRow key={user.user_id}>
                          <TableCell className="font-mono text-xs">{user.user_id.slice(0, 8)}...</TableCell>
                          <TableCell className="text-xs">{user.email}</TableCell>
                          <TableCell className="font-mono">{user.referral_code}</TableCell>
                          <TableCell>
                            <Badge className={getLevelColor(user.current_level)}>
                              {user.current_level}
                            </Badge>
                          </TableCell>
                          <TableCell>{user.total_coins_earned}</TableCell>
                          <TableCell>{user.total_referrals_ever}</TableCell>
                          <TableCell>{user.prizes_redeemed_count}</TableCell>
                          <TableCell>{formatDate(user.created_at)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Usuários Mais Antigos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User ID</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Código</TableHead>
                        <TableHead>Nível</TableHead>
                        <TableHead>Moedas</TableHead>
                        <TableHead>Indicações</TableHead>
                        <TableHead>Cadastro</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {metrics.oldestUsers.map((user) => (
                        <TableRow key={user.user_id}>
                          <TableCell className="font-mono text-xs">{user.user_id.slice(0, 8)}...</TableCell>
                          <TableCell className="text-xs">{user.email}</TableCell>
                          <TableCell className="font-mono">{user.referral_code}</TableCell>
                          <TableCell>
                            <Badge className={getLevelColor(user.current_level)}>
                              {user.current_level}
                            </Badge>
                          </TableCell>
                          <TableCell>{user.total_coins_earned}</TableCell>
                          <TableCell>{user.total_referrals_ever}</TableCell>
                          <TableCell>{formatDate(user.created_at)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="favorites">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Produtos Mais Favoritados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Produto</TableHead>
                        <TableHead>Plataforma</TableHead>
                        <TableHead>Favoritos</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {metrics.topFavoriteProducts.map((product, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="max-w-xs truncate">
                            {product.product_data?.label || product.product_id}
                          </TableCell>
                          <TableCell className="capitalize">
                            {product.product_data?.platform || "-"}
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{product.count}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="shares">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="h-5 w-5 text-blue-500" />
                  Transações Recentes de Compartilhamento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User ID</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Moedas</TableHead>
                        <TableHead>Produto ID</TableHead>
                        <TableHead>Data</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {metrics.recentTransactions
                        .filter(t => t.transaction_type === 'share' || t.transaction_type === 'app_share')
                        .map((transaction) => (
                          <TableRow key={transaction.id}>
                            <TableCell className="font-mono text-xs">
                              {transaction.user_id.slice(0, 8)}...
                            </TableCell>
                            <TableCell>
                              <Badge variant={transaction.transaction_type === 'share' ? 'default' : 'secondary'}>
                                {transaction.transaction_type === 'share' ? 'Produto' : 'App'}
                              </Badge>
                            </TableCell>
                            <TableCell>+{transaction.amount}</TableCell>
                            <TableCell className="font-mono text-xs">
                              {transaction.product_id?.slice(0, 15) || "-"}
                            </TableCell>
                            <TableCell>{formatDate(transaction.created_at)}</TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Produtos Mais Compartilhados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Produto ID</TableHead>
                        <TableHead>Compartilhamentos</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {metrics.topSharedProducts.map((product, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-mono text-xs">{product.product_id}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{product.count}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="referrals">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5 text-green-500" />
                  Indicações Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Quem Indicou</TableHead>
                        <TableHead>Indicado</TableHead>
                        <TableHead>Código</TableHead>
                        <TableHead>Moedas</TableHead>
                        <TableHead>Data</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {metrics.recentReferrals.map((referral) => (
                        <TableRow key={referral.id}>
                          <TableCell className="font-mono text-xs">
                            {referral.referrer_id.slice(0, 8)}...
                          </TableCell>
                          <TableCell className="font-mono text-xs">
                            {referral.referred_id.slice(0, 8)}...
                          </TableCell>
                          <TableCell className="font-mono">{referral.referral_code}</TableCell>
                          <TableCell>+{referral.coins_awarded}</TableCell>
                          <TableCell>{formatDate(referral.created_at)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="redemptions">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="h-5 w-5 text-purple-500" />
                  Resgates Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User ID</TableHead>
                        <TableHead>Nível</TableHead>
                        <TableHead>Produto</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Data</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {metrics.recentRedemptions.map((redemption) => (
                        <TableRow key={redemption.id}>
                          <TableCell className="font-mono text-xs">
                            {redemption.user_id.slice(0, 8)}...
                          </TableCell>
                          <TableCell>
                            <Badge className={getLevelColor(redemption.prize_level)}>
                              {redemption.prize_level}
                            </Badge>
                          </TableCell>
                          <TableCell className="max-w-xs truncate">
                            {redemption.product_name || "-"}
                          </TableCell>
                          <TableCell>
                            <Badge variant={redemption.status === 'pending' ? 'outline' : 'default'}>
                              {redemption.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatDate(redemption.created_at)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

const AdminMetrics = () => {
  return (
    <AdminGuard>
      <AdminMetricsContent />
    </AdminGuard>
  );
};

export default AdminMetrics;
