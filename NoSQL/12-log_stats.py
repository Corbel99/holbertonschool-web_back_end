#!/usr/bin/env python3
"""Affiche des statistiques sur les logs Nginx stockés dans MongoDB"""
from pymongo import MongoClient


if __name__ == "__main__":
    # 1. On se connecte au serveur, puis à la collection nginx de la base logs
    client = MongoClient('mongodb://127.0.0.1:27017')
    nginx_collection = client.logs.nginx

    # 2. On compte tous les documents
    total = nginx_collection.count_documents({})
    print("{} logs".format(total))

    # 3. On compte les documents pour chaque méthode, dans l'ordre demandé
    print("Methods:")
    methodes = ["GET", "POST", "PUT", "PATCH", "DELETE"]
    for methode in methodes:
        nombre = nginx_collection.count_documents({"method": methode})
        # \t = la tabulation demandée au début de la ligne
        print("\tmethod {}: {}".format(methode, nombre))

    # 4. On compte les documents qui ont à la fois GET et /status
    status = nginx_collection.count_documents(
        {"method": "GET", "path": "/status"}
    )
    print("{} status check".format(status))
