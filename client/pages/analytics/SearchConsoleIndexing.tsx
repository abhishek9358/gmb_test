import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";
import { generateIndexing } from "@/lib/gscDummy";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

export default function SearchConsoleIndexing() {
  const data = generateIndexing();
  const indexedPct = Math.round((data.indexed / Math.max(1, data.totalKnown)) * 100);
  const [urls, setUrls] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const list = urls
      .split(/\n|,/) // allow comma or newline
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (list.length === 0) {
      setMessage("Please enter at least one URL.");
      return;
    }
    setMessage(`Submitted ${list.length} URL(s) for indexing. You’ll see updates here once processed.`);
    setUrls("");
  };

  const chartData = [
    { name: "Indexed", value: data.indexed, color: "#22c55e" },
    { name: "Not indexed", value: data.notIndexed, color: "#f59e0b" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><BarChart3 className="w-6 h-6"/>Search Console • Indexing</h1>
        <span className="text-xs text-gray-500">Business: {data.business.name} • Simulated data</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Coverage</CardTitle>
            <CardDescription>Known pages and index status.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-green-50 border border-green-100">
                <p className="text-xs text-green-700">Indexed</p>
                <p className="text-2xl font-semibold text-green-800">{data.indexed}</p>
              </div>
              <div className="p-4 rounded-lg bg-amber-50 border border-amber-100">
                <p className="text-xs text-amber-700">Not indexed</p>
                <p className="text-2xl font-semibold text-amber-800">{data.notIndexed}</p>
              </div>
              <div className="col-span-2 p-4 rounded-lg bg-gray-50 border border-gray-100">
                <p className="text-xs text-gray-600">Indexed %</p>
                <p className="text-2xl font-semibold text-gray-900">{indexedPct}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Coverage chart</CardTitle>
            <CardDescription>Visual breakdown of indexed vs not indexed.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie dataKey="value" data={chartData} nameKey="name" innerRadius={50} outerRadius={80}>
                    {chartData.map((e, i) => (
                      <Cell key={i} fill={e.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Request indexing</CardTitle>
            <CardDescription>Paste page URLs to request indexing. Not indexed pages: {data.notIndexed}.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-3">
              <textarea
                value={urls}
                onChange={(e)=>setUrls(e.target.value)}
                placeholder={data.suggestedUrls.slice(0,3).join("\n")}
                rows={5}
                className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-gbp-blue-500"
              />
              <div className="flex items-center gap-2 flex-wrap">
                {data.suggestedUrls.map((u)=> (
                  <button type="button" key={u} onClick={()=> setUrls((p)=> (p ? p+"\n" : "") + u)} className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded">
                    {u}
                  </button>
                ))}
              </div>
              <button type="submit" className="px-4 py-2 rounded-lg text-white bg-gbp-blue-600">Submit indexing request</button>
              {message && <div className="text-sm text-green-700 bg-green-50 border border-green-200 rounded p-2">{message}</div>}
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Top reasons pages aren’t indexed</CardTitle>
            <CardDescription>Fixing these issues will increase coverage.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-600">
                    <th className="py-2 pr-4">Reason</th>
                    <th className="py-2 pr-4">Pages</th>
                  </tr>
                </thead>
                <tbody>
                  {data.issues.map((it)=> (
                    <tr key={it.reason} className="border-t">
                      <td className="py-2 pr-4 font-medium text-gray-900">{it.reason}</td>
                      <td className="py-2 pr-4">{it.pages}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
