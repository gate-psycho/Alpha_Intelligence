

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DollarSign, CheckCircle, AlertCircle, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FeesChart } from "./FeesChart";


export default function FeesOverviewPage() {
  const totalFees = 500000;
  const feesCollected = 350000;
  const feesRemaining = totalFees - feesCollected;
  const collectionRate = (feesCollected / totalFees) * 100;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold">Fees Overview</h1>
        <p className="text-muted-foreground">A summary of fee collection status.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Fees</CardTitle>
            <DollarSign className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">${totalFees.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Fees Collected</CardTitle>
                <CheckCircle className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
                <div className="text-4xl font-bold text-green-400">${feesCollected.toLocaleString()}</div>
                <Button variant="link" size="sm" className="p-0 h-auto" asChild>
                    <Link href="/administrator/fees/collected">
                        View Collected <Eye className="ml-1 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Fees Remaining</CardTitle>
            <AlertCircle className="h-5 w-5 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-yellow-400">${feesRemaining.toLocaleString()}</div>
             <Button variant="link" size="sm" className="p-0 h-auto" asChild>
                <Link href="/administrator/fees/remaining">
                    View Remaining <Eye className="ml-1 h-4 w-4" />
                </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Collection Progress</CardTitle>
            <CardDescription>
              {collectionRate.toFixed(2)}% of total fees have been collected.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={collectionRate} className="h-4" />
            <div className="flex justify-between mt-2 text-sm text-muted-foreground">
              <span>$0</span>
              <span>${totalFees.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Collections</CardTitle>
            <CardDescription>
              Fees collected over the last 6 months.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FeesChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
