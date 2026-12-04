#!/usr/bin/env python3
"""Insère un nouveau document dans une collection MongoDB"""


def insert_school(mongo_collection, **kwargs):
    """Insère un document construit à partir de kwargs et renvoie son _id"""
    resultat = mongo_collection.insert_one(kwargs)
    return resultat.inserted_id
