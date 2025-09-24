type Coin = {
    asset_id: string;
    name: string;
    type_is_crypto: number;
    data_quote_start: string;
    data_quote_end: string;
    data_orderbook_start: string;
    data_orderbook_end: string;
    data_trade_start: string;
    data_trade_end: string;
    data_symbols_count: number;
    volume_1hrs_usd: number | string;
    volume_1day_usd: number | string;
    volume_1mth_usd: number | string;
    price_usd: number;
    chain_addresses: Array<{
        chain_id: string;
        network_id: string;
        address: string;
    }>;
    data_start: string;
    data_end: string;
};
export declare class AppService {
    private coins;
    constructor();
    private randomUpdateCoins;
    getHello(): string;
    getCoins(assetsIds: string[]): Coin[] | {
        error: string;
    };
}
export {};
