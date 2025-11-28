using System.Net.Http.Json;
using ARES.Application.Interfaces;

namespace ARES.Infrastructure.Dinari;

public class DinariApiClient : IDinariApiClient
{
    private readonly HttpClient _httpClient;

    public DinariApiClient(HttpClient httpClient, DinariApiSettings settings)
    {
        _httpClient = httpClient;
        _httpClient.BaseAddress = new Uri(settings.BaseUrl);
        _httpClient.DefaultRequestHeaders.Add("X-API-Key-Id", settings.ApiKeyId);
        _httpClient.DefaultRequestHeaders.Add("X-API-Secret-Key", settings.ApiSecretKey);
    }

    public async Task<List<StockDto>> GetStocksAsync()
    {
        var response = await _httpClient.GetAsync("/stocks");
        
        if (!response.IsSuccessStatusCode)
        {
            var errorContent = await response.Content.ReadAsStringAsync();
            throw new HttpRequestException(
                $"Dinari API error: {response.StatusCode}. Response: {errorContent}");
        }
        
        var stocks = await response.Content.ReadFromJsonAsync<List<StockDto>>() ?? new();
        return stocks;
    }

    public async Task<StockDto?> GetStockByIdAsync(string stockId)
    {
        var response = await _httpClient.GetAsync($"/stocks/{stockId}");
        
        if (!response.IsSuccessStatusCode)
            return null;
            
        return await response.Content.ReadFromJsonAsync<StockDto>();
    }
}

public class DinariApiSettings
{
    public string BaseUrl { get; set; } = "https://api-enterprise.sandbox.dinari.com/api/v2";
    public string ApiKeyId { get; set; } = string.Empty;
    public string ApiSecretKey { get; set; } = string.Empty;
}
