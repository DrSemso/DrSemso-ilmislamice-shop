-- Orders shipped to Bosnia and Herzegovina are charged in KM (BAM), exactly double the euro price.
alter table public.orders drop constraint if exists orders_currency_check;
alter table public.orders add constraint orders_currency_check check (currency in ('RSD', 'EUR', 'BAM'));
