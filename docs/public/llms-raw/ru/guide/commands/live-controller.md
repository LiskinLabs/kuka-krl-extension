---
title: "Онлайн-контроллер, Sync, Deploy и Compile Gate (16) — KRL Engineering Toolkit"
description: "Подробный справочник команд раздела «Онлайн-контроллер, Sync, Deploy и Compile Gate» с алгоритмами работы, способами вызова и медиа."
---

# Онлайн-контроллер, Sync, Deploy и Compile Gate

В этом разделе собрано **16 команд** (16 активных) из **KRL Engineering Toolkit v1.10.3**. На каждую команду можно сослаться по прямому якорю.

<DocCallout type="danger" title="Безопасность живого контроллера (#T1/#T2, Drives OFF)">

Команды записи (`krl.live.deployToController`) требуют режим `#T1` или `#T2` при выключенных приводах (`drives_on === false`), проверяют KOP по `Info.xml`, захватывают SPOC и подтверждают SHA-256 readback.

</DocCallout>

## pro/virtual-controller-run

### `krl.launchVirtualController` {#krl-launchvirtualcontroller}

<CommandDocBlock id="krl.launchVirtualController" :compactMedia="false" />

### `krl.deployToVirtualController` {#krl-deploytovirtualcontroller}

<CommandDocBlock id="krl.deployToVirtualController" :compactMedia="true" />

## free/virtual-controller-setup

### `krl.checkVirtualControllerStatus` {#krl-checkvirtualcontrollerstatus}

<CommandDocBlock id="krl.checkVirtualControllerStatus" :compactMedia="false" />

### `krl.configureVirtualController` {#krl-configurevirtualcontroller}

<CommandDocBlock id="krl.configureVirtualController" :compactMedia="true" />

## pro/kuka-live-bridge

### `krl.live.connect` {#krl-live-connect}

<CommandDocBlock id="krl.live.connect" :compactMedia="false" />

### `krl.live.disconnect` {#krl-live-disconnect}

<CommandDocBlock id="krl.live.disconnect" :compactMedia="true" />

### `krl.live.fetchBackup` {#krl-live-fetchbackup}

<CommandDocBlock id="krl.live.fetchBackup" :compactMedia="true" />

### `krl.live.openDashboard` {#krl-live-opendashboard}

<CommandDocBlock id="krl.live.openDashboard" :compactMedia="true" />

### `krl.live.openMessages` {#krl-live-openmessages}

<CommandDocBlock id="krl.live.openMessages" :compactMedia="true" />

### `krl.live.scan` {#krl-live-scan}

<CommandDocBlock id="krl.live.scan" :compactMedia="true" />

### `krl.live.restoreDhcp` {#krl-live-restoredhcp}

<CommandDocBlock id="krl.live.restoreDhcp" :compactMedia="true" />

### `krl.live.changeCredentials` {#krl-live-changecredentials}

<CommandDocBlock id="krl.live.changeCredentials" :compactMedia="true" />

## pro/live-sync-deploy-compile-gate

### `krl.live.syncFromController` {#krl-live-syncfromcontroller}

<CommandDocBlock id="krl.live.syncFromController" :compactMedia="false" />

### `krl.live.deployToController` {#krl-live-deploytocontroller}

<CommandDocBlock id="krl.live.deployToController" :compactMedia="true" />

### `krl.live.runCompileGate` {#krl-live-runcompilegate}

<CommandDocBlock id="krl.live.runCompileGate" :compactMedia="true" />

## free/live-certificate-trust

### `krl.live.clearTrustedCertificates` {#krl-live-cleartrustedcertificates}

<CommandDocBlock id="krl.live.clearTrustedCertificates" :compactMedia="false" />
