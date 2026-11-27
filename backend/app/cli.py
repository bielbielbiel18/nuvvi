import argparse
import os
from app.db.connection import make_engine
from app.fixtures import seed
from app.services.privacy import purge_expired_demo

def main():
    parser=argparse.ArgumentParser(description='Nuvvi local demo administration')
    parser.add_argument('command',choices=['seed','retention'])
    parser.add_argument('--apply',action='store_true',help='Actually remove expired synthetic records; otherwise dry run')
    args=parser.parse_args()
    engine=make_engine(os.getenv('DATABASE_URL','sqlite:///./nuvvi.db'))
    try:
        print({'created_synthetic_profiles':seed(engine)} if args.command=='seed' else purge_expired_demo(engine,apply=args.apply))
    finally:engine.dispose()

if __name__=='__main__':main()
