import csv
from datetime import date, timedelta
from pathlib import Path
import sys


def ratio(a, b):
    return f'{a/b:.1%}' if b else 'N/A'


def report(rows):
    completed = []
    last = None
    streak = []
    for row in rows:
        key = row['week_start']
        if not key:
            continue
        day = date.fromisoformat(key)
        if last and day != last + timedelta(days=7):
            raise ValueError('Use consecutive weekly rows including gaps')
        last = day
        if row['coverage'] != 'complete' or row['pending'] != '0' or not row['qualified']:
            print(key, 'incomplete or pending')
            streak.clear()
            continue
        q = int(row['qualified'])
        def number(name):
            return int(row[name]) if row[name] else None
        success, sessions, intl = map(number, ['successful_enquiries','eligible_sessions','international'])
        if q < 0 or (success is not None and q > success) or (intl is not None and not 0 <= intl <= q):
            raise ValueError('Review project counts for ' + key)
        completed.append(q)
        streak.append(q)
        print(key, 'qualified', q, 'met' if q >= 5 else 'below', 'gap', max(0,5-q),
              'qualification', ratio(q,success), 'conversion',ratio(q,sessions),
              'international',ratio(intl,q) if intl is not None else 'N/A',
              '4-week mean',sum(streak[-4:])/4 if len(streak)>=4 else 'N/A',
              'property click gap',max(0,100-number('property_clicks')) if row['property_clicks'] else 'N/A',
              'calls/wins/revenue',*[row[k] or 'N/A' for k in ('calls','wins','revenue','currency')])
    window = completed[-12:]
    hits = sum(n>=5 for n in window)
    print('Complete weeks',len(completed),'last counts',window)
    if len(window)==12:
        print('Historical attainment',f'{hits}/12',ratio(hits,12))
    else:
        print('Insufficient complete weeks for 12-week attainment')
    return hits,len(window)


if __name__ == '__main__':
    if '--test' in sys.argv:
        print('Synthetic data only')
        rows = [dict(week_start=str(date(2026,1,5)+timedelta(weeks=i)),coverage='complete',
                     qualified=str(n),successful_enquiries='15',eligible_sessions='200',international='0',
                     pending='0',calls='',wins='',revenue='',currency='',property_clicks='')
                for i,n in enumerate([0,4,1,5,7,11,5,6,9,5,5,12])]
        assert report(rows)==(9,12) and ratio(0,0)=='N/A'
        rows[1]['coverage']='incomplete'
        assert report(rows)==(9,11)
    else:
        with Path(__file__).with_name('weekly.csv').open(encoding='utf-8-sig') as f:
            report(csv.DictReader(f))
