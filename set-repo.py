#!/usr/bin/env python3
"""Usage: python set-repo.py GITHUB_USER REPO_NAME
Rewrites the four absolute URLs in index.html: canonical, og:url, og:image, twitter:image.
Delete this file before you push the site to GitHub Pages."""
import re,sys
u,r=sys.argv[1:3];b=f"https://{u}.github.io/{r}/"
s=open("index.html").read()
s=re.sub(r'(rel="canonical" href=")[^"]*',r'\g<1>'+b,s)
s=re.sub(r'(og:url" content=")[^"]*',r'\g<1>'+b,s)
s=re.sub(r'(og:image" content=")[^"]*',r'\g<1>'+b+"images/og-image.png",s)
s=re.sub(r'(twitter:image" content=")[^"]*',r'\g<1>'+b+"images/og-image.png",s)
open("index.html","w").write(s);print("updated to",b)
