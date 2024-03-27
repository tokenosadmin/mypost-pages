

module mypost::profile_price {
    friend mypost::reply;
    friend mypost::post;
    friend mypost::profile;
    friend mypost::repost;

    const SUI_MIST: u64 = 1000000000;

    public(friend) fun getProfilePrice (no_of_accessors: u64, cofficient: u64, impact: u64): u64 {
        let price = no_of_accessors * no_of_accessors * SUI_MIST / (cofficient * impact);
        // pool.price = price;
        (price)
    }

}