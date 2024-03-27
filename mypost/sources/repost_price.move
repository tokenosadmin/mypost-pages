

module mypost::repost_price {
    friend mypost::reply;
    friend mypost::post;
    friend mypost::profile;
    friend mypost::repost;

    const SUI_MIST: u64 = 1000000000;

    public(friend) fun getRepostPrice (available_quantity: u64, cofficient: u64, impact: u64): u64 {
        let price = (cofficient * impact) * SUI_MIST /  available_quantity;
        // pool.price = price;
        (price)
    }

}