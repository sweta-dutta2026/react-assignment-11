
import React, { useMemo, useState } from "react";

import {
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Avatar
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import PeopleIcon from "@mui/icons-material/People";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import DownloadIcon from "@mui/icons-material/Download";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";

// ORDER STATUS COLORS

const statusColors = {
  Completed: "#239B78",
  Processing: "#4388D5",
  Pending: "#E6A23C",
  Cancelled: "#DF6670"
};

// SAMPLE ORDER DATA

const orders = [
  { id: "ORD-1048", customer: "Olivia Rhye", date: "2026-12-15", category: "Electronics", amount: 24999, status: "Completed" },
  { id: "ORD-1047", customer: "Phoenix Baker", date: "2026-12-15", category: "Fashion", amount: 4290, status: "Processing" },
  { id: "ORD-1046", customer: "Lana Steiner", date: "2026-12-14", category: "Home & Living", amount: 7850, status: "Pending" },
  { id: "ORD-1045", customer: "Demi Wilkinson", date: "2026-12-14", category: "Electronics", amount: 15999, status: "Completed" },
  { id: "ORD-1044", customer: "Candice Wu", date: "2026-12-13", category: "Beauty", amount: 1850, status: "Cancelled" },
  { id: "ORD-1043", customer: "Natali Craig", date: "2026-12-12", category: "Fashion", amount: 3299, status: "Completed" },
  { id: "ORD-1042", customer: "Drew Cano", date: "2026-12-11", category: "Home & Living", amount: 6490, status: "Processing" },
  { id: "ORD-1041", customer: "Orlando Diggs", date: "2026-12-10", category: "Electronics", amount: 18990, status: "Pending" },
  { id: "ORD-1040", customer: "Andi Lane", date: "2026-12-09", category: "Beauty", amount: 2190, status: "Completed" },
  { id: "ORD-1039", customer: "Kate Morrison", date: "2026-12-08", category: "Fashion", amount: 5490, status: "Cancelled" },
  { id: "ORD-1038", customer: "John Smith", date: "2026-12-06", category: "Electronics", amount: 12499, status: "Completed" },
  { id: "ORD-1037", customer: "Sarah Wilson", date: "2026-12-03", category: "Home & Living", amount: 3990, status: "Processing" }
];

// REVENUE AND SALES TREND DATA

const trendData = [
  { day: "Dec 1", revenue: 18500, sales: 12 },
  { day: "Dec 3", revenue: 24600, sales: 18 },
  { day: "Dec 5", revenue: 21300, sales: 15 },
  { day: "Dec 7", revenue: 32800, sales: 24 },
  { day: "Dec 9", revenue: 28700, sales: 21 },
  { day: "Dec 11", revenue: 39400, sales: 29 },
  { day: "Dec 13", revenue: 35200, sales: 26 },
  { day: "Dec 15", revenue: 46800, sales: 34 }
];

// CURRENCY FORMAT

const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);

// STATISTICS CARD

function StatCard({ title, value, icon, color, change }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${color}`}>{icon}</div>
      </div>

      <h2>{value}</h2>

      <p className="growth">
        <TrendingUpIcon fontSize="small" />
        {change} <span>vs last period</span>
      </p>
    </div>
  );
}

// STATUS BADGE

function StatusBadge({ status }) {
  return (
    <Chip
      size="small"
      label={status}
      sx={{
        backgroundColor: `${statusColors[status]}18`,
        color: statusColors[status],
        fontWeight: 600,
        fontSize: "11px",
        "& .MuiChip-label": { paddingX: 1.2 }
      }}
    />
  );
}

// MAIN DASHBOARD

export default function App() {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [startDate, setStartDate] = useState("2026-12-01");
  const [endDate, setEndDate] = useState("2026-12-15");
  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState("Overview");

  // SIDEBAR NAVIGATION

  const navigateTo = (page, sectionId) => {
    setActivePage(page);

    if (page === "Overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  // FILTER ORDERS

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const dateMatch =
        (!startDate || order.date >= startDate) &&
        (!endDate || order.date <= endDate);

      const categoryMatch =
        category === "All" || order.category === category;

      const statusMatch =
        status === "All" || order.status === status;

      const searchMatch =
        `${order.id} ${order.customer}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return dateMatch && categoryMatch && statusMatch && searchMatch;
    });
  }, [category, status, startDate, endDate, search]);

  // DASHBOARD STATISTICS

  const completedOrders = filteredOrders.filter(
    (order) => order.status === "Completed"
  );

  const revenue = completedOrders.reduce(
    (total, order) => total + order.amount,
    0
  );

  const sales = completedOrders.length;
  const totalOrders = filteredOrders.length;

  const customers = new Set(
    filteredOrders.map((order) => order.customer)
  ).size;

  // PIE CHART DATA

  const pieData = Object.keys(statusColors).map((name) => ({
    name,
    value: filteredOrders.filter((order) => order.status === name).length
  }));

  // CUSTOMER SUMMARY

  const customerData = Object.values(
    filteredOrders.reduce((acc, order) => {
      if (!acc[order.customer]) {
        acc[order.customer] = {
          name: order.customer,
          orders: 0,
          spending: 0
        };
      }

      acc[order.customer].orders += 1;
      acc[order.customer].spending += order.amount;

      return acc;
    }, {})
  ).sort((a, b) => b.spending - a.spending);

  // RESET FILTERS

  const resetFilters = () => {
    setCategory("All");
    setStatus("All");
    setStartDate("2026-12-01");
    setEndDate("2026-12-15");
    setSearch("");
  };

  // EXPORT CSV

  const exportCSV = () => {
    const headings = [
      "Order ID",
      "Customer",
      "Date",
      "Category",
      "Amount",
      "Status"
    ];

    const rows = filteredOrders.map((order) => [
      order.id,
      order.customer,
      order.date,
      order.category,
      order.amount,
      order.status
    ]);

    const csvContent = [headings, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replaceAll('"', '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "order-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className={`dashboard ${darkMode ? "dark-mode" : ""}`}>

      {/* SIDEBAR */}

      <aside className="sidebar">
        <h2 className="logo">
          <span>O</span> Orderly.
        </h2>

        <p className="side-heading">WORKSPACE</p>

        <div
          className={`side-link ${activePage === "Overview" ? "active" : ""}`}
          onClick={() => navigateTo("Overview")}
        >
          <DashboardIcon /> Overview
        </div>

        <div
          className={`side-link ${activePage === "Orders" ? "active" : ""}`}
          onClick={() => navigateTo("Orders", "orders-section")}
        >
          <ShoppingBagIcon /> Orders
        </div>

        <div
          className={`side-link ${activePage === "Customers" ? "active" : ""}`}
          onClick={() => navigateTo("Customers", "customers-section")}
        >
          <PeopleIcon /> Customers
        </div>

        <div className="sidebar-bottom">
          <div className="help-box">
            <strong>Need a hand?</strong>
            <p>
              Explore your dashboard and understand your business performance.
            </p>
          </div>

          <div className="profile">
            <Avatar sx={{ bgcolor: "#DCEBE7", color: "#176B63" }}>
              SD
            </Avatar>

            <div>
              <strong>Sweta Dutta</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* HEADER */}

        <header className="topbar">
          <span>Workspace / {activePage}</span>

          <div className="top-right">
            <span className="online-dot"></span>
            Dashboard Overview

            <Button
              className="theme-toggle"
              onClick={() => setDarkMode((previous) => !previous)}
              startIcon={
                darkMode ? <LightModeIcon /> : <DarkModeIcon />
              }
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </Button>
          </div>
        </header>

        {/* PAGE TITLE */}

        <section className="page-heading">
          <div>
            <p className="eyebrow">MONITOR YOUR BUSINESS</p>
            <h1>Analytics Dashboard</h1>
            <p className="subtitle">
              Here's what's happening with your store today.
            </p>
          </div>

          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={exportCSV}
          >
            Export Report
          </Button>
        </section>

        {/* FILTER SECTION */}

        <section className="filter-panel">
          <div className="filter-heading">
            <h3>Filter Overview</h3>

            <Button
              size="small"
              startIcon={<RefreshIcon />}
              onClick={resetFilters}
            >
              Reset Filters
            </Button>
          </div>

          <div className="filter-controls">
            <div className="date-field">
              <label>FROM DATE</label>
              <TextField
                type="date"
                size="small"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="date-field">
              <label>TO DATE</label>
              <TextField
                type="date"
                size="small"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            <FormControl size="small" className="filter-select">
              <InputLabel>Category</InputLabel>
              <Select
                value={category}
                label="Category"
                onChange={(e) => setCategory(e.target.value)}
              >
                <MenuItem value="All">All Categories</MenuItem>
                <MenuItem value="Electronics">Electronics</MenuItem>
                <MenuItem value="Fashion">Fashion</MenuItem>
                <MenuItem value="Home & Living">Home & Living</MenuItem>
                <MenuItem value="Beauty">Beauty</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="small" className="filter-select">
              <InputLabel>Status</InputLabel>
              <Select
                value={status}
                label="Status"
                onChange={(e) => setStatus(e.target.value)}
              >
                <MenuItem value="All">All Statuses</MenuItem>
                {Object.keys(statusColors).map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
        </section>

        {/* STATISTICS */}

        <section className="stats-grid">
          <StatCard
            title="Total Revenue"
            value={money(revenue)}
            icon={<AttachMoneyIcon />}
            color="mint"
            change="+12.8%"
          />

          <StatCard
            title="Total Sales"
            value={sales}
            icon={<TrendingUpIcon />}
            color="blue"
            change="+8.2%"
          />

          <StatCard
            title="Total Orders"
            value={totalOrders}
            icon={<ShoppingBagIcon />}
            color="amber"
            change="+6.4%"
          />

          <StatCard
            title="Customers"
            value={customers}
            icon={<PeopleIcon />}
            color="rose"
            change="+10.1%"
          />
        </section>

        {/* CHARTS */}

        <section className="charts-grid">

          {/* LINE CHART */}

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Revenue & Sales Trend</h3>
                <p>Track your store performance</p>
              </div>

              <span className="period-label">December 2026</span>
            </div>

            <div className="chart-legend">
              <span>
                <i className="revenue-dot"></i> Revenue
              </span>
              <span>
                <i className="sales-dot"></i> Sales
              </span>
            </div>

            <div className="line-chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid
                    stroke="#EDF1F3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    yAxisId="left"
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />

                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip
                    formatter={(value, name) => [
                      name === "revenue" ? money(value) : value,
                      name === "revenue" ? "Revenue" : "Sales"
                    ]}
                  />

                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#176B63"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 7 }}
                  />

                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="sales"
                    stroke="#E6A23C"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* PIE CHART */}

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Order Status</h3>
                <p>Overview of all order states</p>
              </div>
            </div>

            <div className="pie-chart">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                  >
                    {pieData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={statusColors[entry.name]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="pie-center">
                <strong>{totalOrders}</strong>
                <span>Total Orders</span>
              </div>
            </div>

            <div className="status-legend">
              {Object.entries(statusColors).map(([name, color]) => (
                <div className="status-item" key={name}>
                  <span>
                    <i style={{ background: color }}></i>
                    {name}
                  </span>

                  <strong>
                    {filteredOrders.filter(
                      (order) => order.status === name
                    ).length}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RECENT ORDERS */}

        <section
          className="panel orders-panel"
          id="orders-section"
        >
          <div className="orders-heading">
            <div>
              <h3>Recent Orders</h3>
              <p>Latest transactions from your store</p>
            </div>

            <div className="table-actions">
              <TextField
                size="small"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <SearchIcon sx={{ mr: 1, color: "#999" }} />
                  )
                }}
              />

              <Button
                variant="outlined"
                size="small"
                onClick={exportCSV}
              >
                CSV
              </Button>
            </div>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>ORDER ID</th>
                  <th>CUSTOMER</th>
                  <th>DATE</th>
                  <th>CATEGORY</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.length > 0 ? (
                  filteredOrders.slice(0, 8).map((order) => (
                    <tr key={order.id}>
                      <td className="order-id">{order.id}</td>
                      <td>{order.customer}</td>
                      <td>
                        {new Date(
                          order.date + "T00:00:00"
                        ).toLocaleDateString("en-IN")}
                      </td>
                      <td>{order.category}</td>
                      <td className="amount">{money(order.amount)}</td>
                      <td>
                        <StatusBadge status={order.status} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="no-results">
                      No orders found. Try changing your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            Showing {Math.min(filteredOrders.length, 8)} of{" "}
            {filteredOrders.length} orders
          </div>
        </section>

        {/* CUSTOMERS SECTION */}

        <section
          className="panel customers-panel"
          id="customers-section"
        >
          <div className="orders-heading">
            <div>
              <h3>Customer Overview</h3>
              <p>Customer activity and spending summary</p>
            </div>

            <span className="customer-count">
              {customerData.length} Customers
            </span>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>TOTAL ORDERS</th>
                  <th>TOTAL SPENDING</th>
                  <th>AVERAGE ORDER VALUE</th>
                </tr>
              </thead>

              <tbody>
                {customerData.length > 0 ? (
                  customerData.map((customer, index) => (
                    <tr key={customer.name}>
                      <td>
                        <div className="customer-name">
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: [
                                "#DDF2E9",
                                "#E7EDFC",
                                "#FFF0DC",
                                "#FBE7ED"
                              ][index % 4],
                              color: "#267967",
                              fontSize: 12,
                              fontWeight: 700
                            }}
                          >
                            {customer.name
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)}
                          </Avatar>

                          <strong>{customer.name}</strong>
                        </div>
                      </td>

                      <td>{customer.orders}</td>
                      <td className="amount">
                        {money(customer.spending)}
                      </td>
                      <td>
                        {money(customer.spending / customer.orders)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="no-results">
                      No customers found for the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            Showing {customerData.length} customers
          </div>
        </section>

        {/* FOOTER */}

        <footer className="footer">
          © 2026 Orderly Analytics
          <span>Built for smarter decisions.</span>
        </footer>
      </main>
    </div>
  );
}
