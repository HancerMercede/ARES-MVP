namespace ARES.Domain.Entities;

public class Portfolio
{
    public string AccountId { get; set; } = string.Empty;
    public List<Holding> Holdings { get; set; } = new();
    public decimal TotalValue { get; set; }
    public decimal CashBalance { get; set; }
    public DateTime LastUpdated { get; set; }
}

public class Holding
{
    public string StockId { get; set; } = string.Empty;
    public string Symbol { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public decimal CostBasis { get; set; }
    public decimal CurrentPrice { get; set; }
    public decimal CurrentValue { get; set; }
    public decimal UnrealizedPnL { get; set; }
    public decimal UnrealizedPnLPercentage { get; set; }
}
