import { Injectable } from '@nestjs/common';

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

@Injectable()
export class AppService {
private coins: Coin[] = [
  {
    asset_id: 'BTC',
    name: 'Bitcoin',
    type_is_crypto: 1,
    data_quote_start: '2014-02-24T17:43:05.0000000Z',
    data_quote_end: '2019-11-03T17:55:07.6724523Z',
    data_orderbook_start: '2014-02-24T17:43:05.0000000Z',
    data_orderbook_end: '2019-11-03T17:55:17.8592413Z',
    data_trade_start: '2010-07-17T23:09:17.0000000Z',
    data_trade_end: '2019-11-03T17:55:11.8220000Z',
    data_symbols_count: 22711,
    volume_1hrs_usd: 102894431436.49,
    volume_1day_usd: 2086392323256.16,
    volume_1mth_usd: 57929168359984.54,
    price_usd: 4308.29936156,
    chain_addresses: [
      {
        chain_id: 'ARBITRUM',
        network_id: 'MAINNET',
        address: '0x2f2a2543b76a4166549f7aab2e75bef0aefc5b0f',
      },
      {
        chain_id: 'ETHEREUM',
        network_id: 'MAINNET',
        address: '0x2260fac5e5542a773aa44fbcfedf7c193bc2c599',
      },
    ],
    data_start: '2010-07-17',
    data_end: '2019-11-03',
  },
  {
    asset_id: 'ETH',
    name: 'Ether',
    type_is_crypto: 1,
    data_quote_start: '2014-02-24T17:43:05.0000000Z',
    data_quote_end: '2019-11-03T17:55:07.6724523Z',
    data_orderbook_start: '2014-02-24T17:43:05.0000000Z',
    data_orderbook_end: '2019-11-03T17:55:17.8592413Z',
    data_trade_start: '2010-07-17T23:09:17.0000000Z',
    data_trade_end: '2019-11-03T17:55:11.8220000Z',
    data_symbols_count: 18000,
    volume_1hrs_usd: 5000000000.12,
    volume_1day_usd: 246623.01735371,
    volume_1mth_usd: 1000000000.55,
    price_usd: 305.11221298,
    chain_addresses: [],
    data_start: '2010-07-17',
    data_end: '2019-11-03',
  },
  {
    asset_id: 'LTC',
    name: 'Litecoin',
    type_is_crypto: 1,
    data_quote_start: '2014-02-24T17:43:05.0000000Z',
    data_quote_end: '2019-11-03T17:55:07.6724523Z',
    data_orderbook_start: '2014-02-24T17:43:05.0000000Z',
    data_orderbook_end: '2019-11-03T17:55:17.8592413Z',
    data_trade_start: '2010-07-17T23:09:17.0000000Z',
    data_trade_end: '2019-11-03T17:55:11.8220000Z',
    data_symbols_count: 12000,
    volume_1hrs_usd: 123456789.01,
    volume_1day_usd: 73493.19054941,
    volume_1mth_usd: 200000000.22,
    price_usd: 44.14858272,
    chain_addresses: [],
    data_start: '2010-07-17',
    data_end: '2019-11-03',
  },
  {
    asset_id: 'XMR',
    name: 'Monero',
    type_is_crypto: 1,
    data_quote_start: '2014-02-24T17:43:05.0000000Z',
    data_quote_end: '2019-11-03T17:55:07.6724523Z',
    data_orderbook_start: '2014-02-24T17:43:05.0000000Z',
    data_orderbook_end: '2019-11-03T17:55:17.8592413Z',
    data_trade_start: '2010-07-17T23:09:17.0000000Z',
    data_trade_end: '2019-11-03T17:55:11.8220000Z',
    data_symbols_count: 9000,
    volume_1hrs_usd: 88888888.88,
    volume_1day_usd: 32702.2061543,
    volume_1mth_usd: 150000000.33,
    price_usd: 48.35228264,
    chain_addresses: [],
    data_start: '2010-07-17',
    data_end: '2019-11-03',
  },
  {
    asset_id: 'XRP',
    name: 'Ripple',
    type_is_crypto: 1,
    data_quote_start: '2014-02-24T17:43:05.0000000Z',
    data_quote_end: '2019-11-03T17:55:07.6724523Z',
    data_orderbook_start: '2014-02-24T17:43:05.0000000Z',
    data_orderbook_end: '2019-11-03T17:55:17.8592413Z',
    data_trade_start: '2010-07-17T23:09:17.0000000Z',
    data_trade_end: '2019-11-03T17:55:11.8220000Z',
    data_symbols_count: 10000,
    volume_1hrs_usd: 55555555.55,
    volume_1day_usd: 34746038.642504,
    volume_1mth_usd: 120000000.44,
    price_usd: 0.15821067,
    chain_addresses: [],
    data_start: '2010-07-17',
    data_end: '2019-11-03',
  },
  {
    asset_id: 'DOGE',
    name: 'Dogecoin',
    type_is_crypto: 1,
    data_quote_start: '2014-02-24T17:43:05.0000000Z',
    data_quote_end: '2019-11-03T17:55:07.6724523Z',
    data_orderbook_start: '2014-02-24T17:43:05.0000000Z',
    data_orderbook_end: '2019-11-03T17:55:17.8592413Z',
    data_trade_start: '2010-07-17T23:09:17.0000000Z',
    data_trade_end: '2019-11-03T17:55:11.8220000Z',
    data_symbols_count: 8000,
    volume_1hrs_usd: 22222222.22,
    volume_1day_usd: 18085345.215979,
    volume_1mth_usd: 90000000.55,
    price_usd: 0.00163367,
    chain_addresses: [],
    data_start: '2010-07-17',
    data_end: '2019-11-03',
  },
  {
    asset_id: 'DASH',
    name: 'Dash',
    type_is_crypto: 1,
    data_quote_start: '2014-02-24T17:43:05.0000000Z',
    data_quote_end: '2019-11-03T17:55:07.6724523Z',
    data_orderbook_start: '2014-02-24T17:43:05.0000000Z',
    data_orderbook_end: '2019-11-03T17:55:17.8592413Z',
    data_trade_start: '2010-07-17T23:09:17.0000000Z',
    data_trade_end: '2019-11-03T17:55:11.8220000Z',
    data_symbols_count: 7000,
    volume_1hrs_usd: 33333333.33,
    volume_1day_usd: 9451.35432717,
    volume_1mth_usd: 80000000.66,
    price_usd: 244.87218461,
    chain_addresses: [],
    data_start: '2010-07-17',
    data_end: '2019-11-03',
  },
  {
    asset_id: 'MAID',
    name: 'MaidSafeCoin',
    type_is_crypto: 1,
    data_quote_start: '2014-02-24T17:43:05.0000000Z',
    data_quote_end: '2019-11-03T17:55:07.6724523Z',
    data_orderbook_start: '2014-02-24T17:43:05.0000000Z',
    data_orderbook_end: '2019-11-03T17:55:17.8592413Z',
    data_trade_start: '2010-07-17T23:09:17.0000000Z',
    data_trade_end: '2019-11-03T17:55:11.8220000Z',
    data_symbols_count: 6000,
    volume_1hrs_usd: 11111111.11,
    volume_1day_usd: 12345.67,
    volume_1mth_usd: 70000000.77,
    price_usd: 0.40409398,
    chain_addresses: [],
    data_start: '2010-07-17',
    data_end: '2019-11-03',
  },
  {
    asset_id: 'LSK',
    name: 'Lisk',
    type_is_crypto: 1,
    data_quote_start: '2014-02-24T17:43:05.0000000Z',
    data_quote_end: '2019-11-03T17:55:07.6724523Z',
    data_orderbook_start: '2014-02-24T17:43:05.0000000Z',
    data_orderbook_end: '2019-11-03T17:55:17.8592413Z',
    data_trade_start: '2010-07-17T23:09:17.0000000Z',
    data_trade_end: '2019-11-03T17:55:11.8220000Z',
    data_symbols_count: 5000,
    volume_1hrs_usd: 4444444.44,
    volume_1day_usd: 8888.88,
    volume_1mth_usd: 60000000.88,
    price_usd: 2.17722963,
    chain_addresses: [],
    data_start: '2010-07-17',
    data_end: '2019-11-03',
  },
  {
    asset_id: 'SJCX',
    name: 'Storjcoin X',
    type_is_crypto: 1,
    data_quote_start: '2014-02-24T17:43:05.0000000Z',
    data_quote_end: '2019-11-03T17:55:07.6724523Z',
    data_orderbook_start: '2014-02-24T17:43:05.0000000Z',
    data_orderbook_end: '2019-11-03T17:55:17.8592413Z',
    data_trade_start: '2010-07-17T23:09:17.0000000Z',
    data_trade_end: '2019-11-03T17:55:11.8220000Z',
    data_symbols_count: 4000,
    volume_1hrs_usd: 2222222.22,
    volume_1day_usd: 7777.77,
    volume_1mth_usd: 50000000.99,
    price_usd: 2.17722963,
    chain_addresses: [],
    data_start: '2010-07-17',
    data_end: '2019-11-03',
  },
];

  constructor() {
    setInterval(
      () => {
        this.randomUpdateCoins();
      },
      5 * 1000, // 10秒 // 3 * 60 * 1000,
    );
  }

  private randomUpdateCoins() {
    this.coins.forEach((coin) => {
      // 随机增减范围
      const rand = (base: number, percent = 0.01) => {
        const delta = base * percent;
        return base + (Math.random() - 0.5) * 2 * delta;
      };

      // 只对 number 类型的字段做处理
      if (typeof coin.data_symbols_count === 'number') {
        coin.data_symbols_count = Math.round(
          rand(coin.data_symbols_count, 0.01),
        );
      }
      if (typeof coin.volume_1hrs_usd === 'number') {
        coin.volume_1hrs_usd = rand(coin.volume_1hrs_usd as number, 0.03);
      }
      if (typeof coin.volume_1day_usd === 'number') {
        coin.volume_1day_usd = rand(coin.volume_1day_usd as number, 0.03);
      }
      if (typeof coin.volume_1mth_usd === 'number') {
        coin.volume_1mth_usd = rand(coin.volume_1mth_usd as number, 0.03);
      }
      if (typeof coin.price_usd === 'number') {
        coin.price_usd = rand(coin.price_usd, 0.02);
      }
    });
  }

  getHello(): string {
    return 'Hello World!';
  }

  getCoins(assetsIds: string[]): Coin[] | { error: string } {
    const result = this.coins.filter((coin) =>
      assetsIds.some((id) => coin.asset_id.toLowerCase() === id.toLowerCase()),
    );
    if (result.length === 0) {
      return { error: '资产未找到' };
    }
    return result;
  }
}
