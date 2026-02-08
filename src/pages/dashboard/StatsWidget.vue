<script setup>
import CodeBlock from '../../components/CodeBlock.vue'
import Callout from '../../components/Callout.vue'

const basicStatsCode = `<?php

namespace App\\VoltPanel\\Widgets;

use Rhaima\\VoltPanel\\Widgets\\StatsOverviewWidget;

class TotalUsers extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    public static function make(): static
    {
        $widget = new static();

        return $widget
            ->heading('Total Users')
            ->value('1,234')
            ->icon('heroicon-o-users')
            ->color('primary');
    }
}`

const dynamicDataCode = `use App\\Models\\User;
use App\\Models\\Order;

public static function make(): static
{
    $widget = new static();

    return $widget
        ->heading('Total Users')
        ->value(number_format(User::count()))
        ->icon('heroicon-o-users')
        ->color('primary');
}`

const iconsCode = `public static function make(): static
{
    $widget = new static();

    return $widget
        ->heading('Total Users')
        ->value((string) User::count())
        ->icon('heroicon-o-users')   // Heroicon name
        ->color('primary');
}

// Available icons: any Heroicon outline name
// e.g. 'heroicon-o-users', 'heroicon-o-currency-dollar',
//      'heroicon-o-shopping-cart', 'heroicon-o-cube'`

const descriptionsTrendsCode = `public static function make(): static
{
    $widget = new static();

    $usersThisMonth = User::whereMonth('created_at', now()->month)->count();
    $usersLastMonth = User::whereMonth('created_at', now()->subMonth()->month)->count();
    $growth = $usersLastMonth > 0
        ? round((($usersThisMonth - $usersLastMonth) / $usersLastMonth) * 100, 1)
        : 0;

    return $widget
        ->heading('Total Users')
        ->value(number_format(User::count()))
        ->description($growth >= 0 ? "+{$growth}% from last month" : "{$growth}% from last month")
        ->icon('heroicon-o-users');
}`

const colorsCode = `// Each stat widget is a separate class with its own color
class ActiveUsers extends StatsOverviewWidget
{
    public static function make(): static
    {
        $widget = new static();

        return $widget
            ->heading('Active Users')
            ->value((string) User::where('is_active', true)->count())
            ->color('success')     // green
            ->icon('heroicon-o-check-circle');
    }
}

// Available colors: 'primary', 'secondary', 'success',
//                   'danger', 'warning', 'info'`

const clickableStatsCode = `public static function make(): static
{
    $widget = new static();

    return $widget
        ->heading('Pending Orders')
        ->value((string) Order::where('status', 'pending')->count())
        ->icon('heroicon-o-shopping-cart')
        ->color('warning')
        ->url(route('voltpanel.resources.index', ['resource' => 'orders']));
}`

const completeExampleCode = `<?php

namespace App\\VoltPanel\\Widgets;

use App\\Models\\Order;
use App\\Models\\User;
use Rhaima\\VoltPanel\\Widgets\\StatsOverviewWidget;

class DashboardStats extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    public static function make(): static
    {
        $widget = new static();
        $widget->columnSpan(3);

        // Calculate metrics
        $totalUsers = User::count();
        $newUsersToday = User::whereDate('created_at', today())->count();
        $pendingOrders = Order::where('status', 'pending')->count();

        return $widget
            ->heading('Total Users')
            ->value(number_format($totalUsers))
            ->description("+{$newUsersToday} today")
            ->icon('heroicon-o-users')
            ->color('primary');
    }
}`
</script>

<template>
  <div class="prose dark:prose-invert max-w-none">
    <h1>Stats Widget</h1>

    <p class="lead text-xl text-gray-600 dark:text-gray-400">
      Display key metrics with stat cards showing numbers, trends, and icons.
    </p>

    <h2 id="basic-stats">Basic Stats Widget</h2>

    <p>Each stat card is a separate widget class that extends <code>StatsOverviewWidget</code>. Configure it via the fluent <code>make()</code> method:</p>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/TotalUsers.php"
      :code="basicStatsCode"
    />

    <Callout type="info">
      Each stat is a separate widget class. Register multiple stat widgets in your Panel to display them side by side on the dashboard.
    </Callout>

    <h2 id="dynamic-data">Dynamic Data</h2>

    <p>Fetch real data from your database in the <code>make()</code> method:</p>

    <CodeBlock
      language="php"
      :code="dynamicDataCode"
    />

    <h2 id="icons">Adding Icons</h2>

    <CodeBlock
      language="php"
      :code="iconsCode"
    />

    <h2 id="descriptions">Descriptions & Trends</h2>

    <CodeBlock
      language="php"
      :code="descriptionsTrendsCode"
    />

    <h2 id="colors">Color Customization</h2>

    <CodeBlock
      language="php"
      :code="colorsCode"
    />

    <p>Available colors: <code>primary</code>, <code>secondary</code>, <code>success</code>, <code>danger</code>, <code>warning</code>, <code>info</code></p>

    <h2 id="links">Clickable Stats</h2>

    <CodeBlock
      language="php"
      :code="clickableStatsCode"
    />

    <h2 id="example">Complete Example</h2>

    <CodeBlock
      language="php"
      filename="app/VoltPanel/Widgets/DashboardStats.php"
      :code="completeExampleCode"
    />
  </div>
</template>
