#[test_only]
#[allow(unused_use)]
module mypost::protocol_test {
    use sui::test_scenario as ts;
    use sui::test_utils;
    use mypost::protocol::{Self, PROTOCOL, Interval, UpdateFeeCap, AdminCap};
    use sui::clock::{Self, Clock};

    // const ONE_DAY: u64 = 86400000;
    // const THREE_DAYS: u64 = 259200000;
    // const FIVE_DAYS: u64 = 432000000;
    // const TEN_DAYS: u64 = 864000000;
    // const THIRTY_DAYS: u64 = 2592000000;

    const ADMIN: address = @0xAD;

    #[test]
    fun test_update_protocol() {
        let ts = ts::begin(ADMIN);
        {
            ts::next_tx(&mut ts, ADMIN);
            protocol::init_for_testing(
                test_utils::create_one_time_witness<PROTOCOL>(), 
                ts::ctx(&mut ts)
            );
            protocol::create_interval(ts::ctx(&mut ts));
        };
        {
            ts::next_tx(&mut ts, ADMIN);
            let clock: Clock = clock::create_for_testing(ts::ctx(&mut ts));
            let cap: AdminCap = ts::take_from_sender(&ts);
            protocol::authorize(&cap, ADMIN, ts::ctx(&mut ts), &clock);
            ts::return_to_sender<AdminCap>(&ts, cap);
            clock::destroy_for_testing(clock);
        };
        {
            ts::next_tx(&mut ts, ADMIN);
            let interval: Interval = ts::take_shared(&ts);
            let cap: UpdateFeeCap = ts::take_from_sender(&ts);
            let clock: Clock = clock::create_for_testing(ts::ctx(&mut ts));
            protocol::update_protocol_fee(&cap, &mut interval,
            25, 86400000, 17, 259200000,
            13, 259200000, 9, 864000000,
            5, 2592000000, 2, &clock);
            //debug::print(&interval);
            let (short_fee_percent, short_interval,
            short_long_fee_percent, short_long_interval,
            long_fee_percent, long_interval,
            long_hold_fee_percent, long_hold_interval,
            hold_fee_percent, hold_interval,
            hold_tight_fee_percent, hold_tight_interval) = protocol::get_short(&interval);
            assert!(short_fee_percent == 25, 0);
            assert!(short_long_fee_percent == 17, 0);
            assert!(long_fee_percent == 13, 0);
            assert!(long_hold_fee_percent == 9, 0);
            assert!(hold_fee_percent == 5, 0);
            assert!(hold_tight_fee_percent == 2, 0);
            ts::return_to_sender<UpdateFeeCap>(&ts, cap);
            ts::return_shared<Interval>(interval);
            clock::destroy_for_testing(clock);
        };
        ts::end(ts);
    }

    #[test]
    fun test_get_protocol_fee() {
        let ts = ts::begin(ADMIN);
        {
            ts::next_tx(&mut ts, ADMIN);
            let clock: Clock = clock::create_for_testing(ts::ctx(&mut ts));
            protocol::init_for_testing(
                test_utils::create_one_time_witness<PROTOCOL>(), 
                ts::ctx(&mut ts)
            );
            protocol::create_interval(ts::ctx(&mut ts));
            clock::destroy_for_testing(clock);
        };
        {
            ts::next_tx(&mut ts, ADMIN);
            let interval: Interval = ts::take_shared(&ts);
            let buy: u64 = 1704038400000;
            let sell: u64 = 1704110400000;
            let result = protocol::get_protocol_fee(&interval, buy, sell);
            //debug::print(&result);
            assert!(result == 20, 0);
            ts::return_shared<Interval>(interval);
        };
        {
            ts::next_tx(&mut ts, ADMIN);
            let interval: Interval = ts::take_shared(&ts);
            let buy: u64 = 1704038400000;
            let sell: u64 = 1704196800000;
            let result = protocol::get_protocol_fee(&interval, buy, sell);
            //debug::print(&result);
            assert!(result == 16, 0);
            ts::return_shared<Interval>(interval);
        };
        {
            ts::next_tx(&mut ts, ADMIN);
            let interval: Interval = ts::take_shared(&ts);
            let buy: u64 = 1704038400000;
            let sell: u64 = 1704369600000;
            let result = protocol::get_protocol_fee(&interval, buy, sell);
            //debug::print(&result);
            assert!(result == 12, 0);
            ts::return_shared<Interval>(interval);
        };
        {
            ts::next_tx(&mut ts, ADMIN);
            let interval: Interval = ts::take_shared(&ts);
            let buy: u64 = 1704038400000;
            let sell: u64 = 1704542400000;
            let result = protocol::get_protocol_fee(&interval, buy, sell);
            //debug::print(&result);
            assert!(result == 8, 0);
            ts::return_shared<Interval>(interval);
        };
        {
            ts::next_tx(&mut ts, ADMIN);
            let interval: Interval = ts::take_shared(&ts);
            let buy: u64 = 1704038400000;
            let sell: u64 = 1705752000000;
            let result = protocol::get_protocol_fee(&interval, buy, sell);
            //debug::print(&result);
            assert!(result == 4, 0);
            ts::return_shared<Interval>(interval);
        };
        {
            ts::next_tx(&mut ts, ADMIN);
            let interval: Interval = ts::take_shared(&ts);
            let buy: u64 = 1704038400000;
            let sell: u64 = 1706788800000;
            let result = protocol::get_protocol_fee(&interval, buy, sell);
            //debug::print(&result);
            assert!(result == 1, 0);
            ts::return_shared<Interval>(interval);
        };
        ts::end(ts);
    }
}